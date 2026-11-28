#!/usr/bin/env node
// Comprehensive validation for Antigravity Animation Skills:
//   1. plugin.json schema (allowed top-level fields, logo exists, <= 3 suggestedPrompts)
//   2. skills/*/SKILL.md YAML frontmatter (name matches dir, description non-empty)
//   3. agents/*.md and skills/minecraft-story/agents/*.md parity + Antigravity frontmatter
//   4. No leftover ~/.claude or Claude-only tool references in docs/scripts
//   5. captions.py parity + smoke test (--key-color, --keep, safe zone, mp4/json output)
//   6. init_project.mjs dry & full scaffold test (diorama & rail templates)
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let passed = 0;
let failed = 0;

function check(label, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${label}`);
  } catch (err) {
    failed++;
    console.log(`  ✗ ${label}\n    ${err?.message || err}`);
  }
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  let currentKey = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      fm[currentKey] = kv[2].trim();
    } else if (currentKey && /^\s+/.test(line)) {
      fm[currentKey] = (fm[currentKey] ? fm[currentKey] + " " : "") + line.trim();
    }
  }
  return fm;
}

console.log("1. Plugin manifest");
check("plugin.json exists and conforms to Antigravity schema", () => {
  const p = JSON.parse(fs.readFileSync(path.join(ROOT, "plugin.json"), "utf8"));
  const allowed = new Set(["name", "displayName", "version", "description", "logo", "suggestedPrompts", "author", "homepage", "repository", "disabled"]);
  for (const k of Object.keys(p)) {
    assert(allowed.has(k), `Unknown top-level field in plugin.json: ${k}`);
  }
  assert.match(p.name, /^[a-z0-9-]+$/, "plugin name must be lowercase kebab-case");
  assert(p.description && p.description.length > 10, "description required");
  assert(p.logo && fs.existsSync(path.join(ROOT, p.logo)), `logo not found: ${p.logo}`);
  assert(Array.isArray(p.suggestedPrompts) && p.suggestedPrompts.length <= 3, "suggestedPrompts must be <= 3");
});

console.log("2. Skills frontmatter");
const skillsDir = path.join(ROOT, "skills");
for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  check(`skills/${entry.name}/SKILL.md valid`, () => {
    const md = fs.readFileSync(path.join(skillsDir, entry.name, "SKILL.md"), "utf8");
    const fm = parseFrontmatter(md);
    assert(fm, "Missing YAML frontmatter");
    assert.equal(fm.name, entry.name, `name "${fm.name}" does not match folder "${entry.name}"`);
    assert(fm.description && fm.description.length > 20, "description too short or missing");
  });
}

console.log("3. Antigravity subagents");
const rootAgentsDir = path.join(ROOT, "agents");
const skillAgentsDir = path.join(ROOT, "skills", "minecraft-story", "agents");
const VALID_TOOLS = new Set(["read_file", "edit_file", "write_file", "run_command", "manage_task", "search_web"]);
const agentFiles = fs.readdirSync(rootAgentsDir).filter((f) => f.endsWith(".md")).sort();
check("all 9 subagents present in agents/ and synced with minecraft-story/agents/", () => {
  assert.equal(agentFiles.length, 9, `expected 9 agents, got ${agentFiles.length}`);
  for (const f of agentFiles) {
    const a = fs.readFileSync(path.join(rootAgentsDir, f), "utf8");
    const b = fs.readFileSync(path.join(skillAgentsDir, f), "utf8");
    assert.equal(a, b, `mismatch between agents/${f} and skills/minecraft-story/agents/${f}`);
  }
});
for (const f of agentFiles) {
  check(`agents/${f} Antigravity frontmatter valid`, () => {
    const text = fs.readFileSync(path.join(rootAgentsDir, f), "utf8");
    const fm = parseFrontmatter(text);
    assert(fm, "Missing frontmatter");
    assert.equal(fm.name, f.replace(/\.md$/, ""), "name must match filename");
    assert.equal(fm.subagent, "true", "subagent must be true");
    assert.equal(fm.mainAgent, "false", "mainAgent must be false");
    assert(!("model" in fm), "Claude model field should be omitted");
    assert(!("hooks" in fm), "Claude hooks frontmatter should be omitted");
    const tools = (fm.tools || "").replace(/^\[|\]$/g, "").split(",").map((s) => s.trim()).filter(Boolean);
    assert(tools.length >= 1, "tools list must not be empty");
    for (const t of tools) assert(VALID_TOOLS.has(t), `Invalid Antigravity tool "${t}"`);
  });
}

console.log("4. Antigravity migration hygiene");
check("no leftover ~/.claude or Claude-only tool tokens in active skills/agents/docs", () => {
  const hits = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git" || e.name === "node_modules" || e.name === "out") continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.(md|mjs|js|py|json|ts|tsx)$/i.test(e.name)) {
        const txt = fs.readFileSync(full, "utf8");
        if (/(\.claude\/|~\/\.claude|AskUserQuestion|SendUserFile|claude\.ai\/artifact|E:\\animated-shorts|E:\\assets-library)/i.test(txt)) {
          hits.push(path.relative(ROOT, full));
        }
      }
    }
  };
  for (const sub of ["skills", "agents", "engines", "plugin.json", "README.md", "README.id.md", "CONTRIBUTING.md"]) {
    const p = path.join(ROOT, sub);
    if (fs.statSync(p).isDirectory()) walk(p);
    else {
      const txt = fs.readFileSync(p, "utf8");
      if (/(\.claude\/|~\/\.claude|AskUserQuestion|SendUserFile)/i.test(txt)) hits.push(sub);
    }
  }
  assert.equal(hits.length, 0, `Leftover Claude references found in: ${hits.join(", ")}`);
});

console.log("5. Captions script parity & smoke test");
const capA = path.join(ROOT, "skills", "captions", "scripts", "captions.py");
const capB = path.join(ROOT, "skills", "cartoon-3d-short", "templates", "scripts", "captions.py");
check("captions.py copies in captions/ and cartoon-3d-short/ match", () => {
  assert.equal(fs.readFileSync(capA, "utf8"), fs.readFileSync(capB, "utf8"));
});
check("captions.py renders green-screen clip with --key-color and --keep", () => {
  const py = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "agy-cap-"));
  const wordsPath = path.join(tmp, "words.json");
  const outDir = path.join(tmp, "out");
  const sampleWords = [
    { w: "The", s: 0.0, e: 0.18 },
    { w: "BRIDGE", s: 0.2, e: 0.55 },
    { w: "collapsed", s: 0.56, e: 0.9 },
    { w: "near", s: 0.92, e: 1.1 },
    { w: "Mona", s: 1.12, e: 1.38 },
    { w: "Lisa", s: 1.39, e: 1.65 },
    { w: "TODAY.", s: 1.66, e: 2.0 },
  ];
  fs.writeFileSync(wordsPath, JSON.stringify(sampleWords), "utf8");
  const r = spawnSync(py, [capA, wordsPath, outDir, "--w", "540", "--h", "960", "--fps", "30", "--dur", "2.1", "--key-color", "FFD21F", "--keep", "near Mona Lisa"], { encoding: "utf8" });
  assert.equal(r.status, 0, `captions.py exited ${r.status}: ${r.stderr}\n${r.stdout}`);
  const cjson = JSON.parse(fs.readFileSync(path.join(outDir, "captions.json"), "utf8"));
  assert(cjson.some((c) => c.text.includes("NEAR MONA LISA")), `Expected kept phrase 'NEAR MONA LISA' in ${JSON.stringify(cjson)}`);
  const bridgeChunk = cjson.find((c) => c.tokens.includes("BRIDGE"));
  assert(bridgeChunk, "BRIDGE chunk missing");
  assert.deepEqual(bridgeChunk.keys.slice(0, 2), [false, true], `Expected [false, true] key mask on 'THE BRIDGE', got ${JSON.stringify(bridgeChunk)}`);
  assert(fs.existsSync(path.join(outDir, "captions_green.mp4")), "captions_green.mp4 not generated");
  const ff = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate", "-of", "json", path.join(outDir, "captions_green.mp4")], { encoding: "utf8" });
  assert.equal(ff.status, 0, "ffprobe failed");
  const stream = JSON.parse(ff.stdout).streams[0];
  assert.equal(stream.width, 540);
  assert.equal(stream.height, 960);
  assert.equal(stream.r_frame_rate, "30/1");
  fs.rmSync(tmp, { recursive: true, force: true });
});

console.log("6. Project scaffolder (init_project.mjs)");
for (const tpl of ["diorama", "rail"]) {
  check(`init_project.mjs scaffolds --template ${tpl}`, () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `agy-init-${tpl}-`));
    const initScript = path.join(ROOT, "skills", "cartoon-3d-short", "scripts", "init_project.mjs");
    const r = spawnSync(process.execPath, [initScript, tmp, "--template", tpl, "--slug", "demo", "--comp", "DemoComp"], { encoding: "utf8" });
    assert.equal(r.status, 0, `init_project failed: ${r.stderr}\n${r.stdout}`);
    const pkg = JSON.parse(fs.readFileSync(path.join(tmp, "package.json"), "utf8"));
    assert.equal(pkg.dependencies.three, "0.170.0");
    assert.equal(pkg.dependencies.postprocessing, "6.36.6");
    assert.equal(pkg.dependencies["@react-three/postprocessing"], "3.0.4");
    assert(fs.existsSync(path.join(tmp, "remotion.config.ts")), "remotion.config.ts missing");
    assert(fs.existsSync(path.join(tmp, "tsconfig.json")), "tsconfig.json missing");
    assert(fs.existsSync(path.join(tmp, "src", "index.ts")), "src/index.ts missing");
    const rootTsx = fs.readFileSync(path.join(tmp, "src", "Root.tsx"), "utf8");
    assert(rootTsx.includes('id="DemoComp"'), "Composition ID not registered in Root.tsx");
    assert(fs.existsSync(path.join(tmp, "scripts", "captions.py")), "captions.py not copied");
    assert(fs.existsSync(path.join(tmp, "scripts", "_remotion_env.mjs")), "_remotion_env.mjs not copied");
    assert(fs.existsSync(path.join(tmp, "audio", "mix.py")), "audio/mix.py not copied");
    fs.rmSync(tmp, { recursive: true, force: true });
  });
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
