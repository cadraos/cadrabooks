# CadraBooks plugin

Skills and an MCP server for [CadraBooks](https://cadrabooks.com), an accounting application. One plugin, three hosts: Claude Code, Codex and the Cadra copilot.

Skills hold no tenant data, secrets or private URLs. They teach an assistant how each CadraBooks module works; the data always comes from the MCP tools.

## Layout

```
.claude-plugin/marketplace.json     marketplace listing (one plugin)
plugins/cadrabooks/
  .claude-plugin/plugin.json        plugin manifest
  .mcp.json                         MCP server URL (no credentials)
  skills/<slug>/SKILL.md            on-demand module skills
  skills/<slug>/references/*.md     cases and result facts per skill
scripts/validate.mjs                manifest, size and secret checks (CI)
```

## Install

Claude Code:

```
/plugin marketplace add cadraos/cadrabooks
/plugin install cadrabooks@cadrabooks
```

Codex: copy `plugins/cadrabooks/skills/` into your Codex skills directory and add the MCP server URL from `plugins/cadrabooks/.mcp.json` to your Codex MCP configuration.

Authentication uses the endpoint's own credential paths (a personal API key you create in CadraBooks, or the bearer challenge the server returns). No key is stored in this repository.

## Skill rules

- `SKILL.md`: principle, steps, hard musts. At most 2,500 characters. Frontmatter `description` at most 300 characters and trigger-shaped.
- `references/`: cases, wording and one row per result fact a tool returns.
- A skill names the tools it uses and nothing else; it never holds a customer, entity, email or key.

## Checks

```
node scripts/validate.mjs
```

Runs in CI on every push and pull request.

## License

MIT
