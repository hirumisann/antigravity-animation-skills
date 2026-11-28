# Contributing

Thanks for helping improve **Antigravity Animation Skills**!

## Workflow

1. Fork and clone the repository.
2. Create a branch for your change.
3. Test your changes in an Antigravity workspace (by placing the folder in `<workspace>/.agents/plugins/antigravity-animation-skills` or `<workspace>/.agents/skills/`).
4. Run the full verification suite before opening a PR:
   ```bash
   node tests/validate_repo.mjs
   node skills/minecraft-story/tests/run_tests.mjs
   ```
5. Check syntax and ensure no personal filesystem paths (e.g. `C:\Users\...`, `E:\...`, or legacy Claude tool references) are introduced.

## Pull request rules

- Keep changes focused on one skill or component when possible.
- Preserve existing MIT notices and never commit third-party copyrighted textures, reference frames, audio, or `.env` API keys.
- Run `validate_repo.mjs` and `run_tests.mjs` and include the test output in your PR description.
