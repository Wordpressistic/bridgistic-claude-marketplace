<p align="center">
  <a href="https://bridgistic.app"><img src="https://bridgistic.app/assets/bridgistic-logo.png" alt="Bridgistic" width="420"></a>
</p>

<p align="center"><strong>Bridgistic for Claude and MCP marketplaces: safe AI control for WordPress, with scoped keys, signed requests, human approvals, snapshots and a full audit trail.</strong></p>

<p align="center">
  <a href="https://github.com/Wordpressistic/bridgistic-claude-marketplace/releases/latest"><img src="https://img.shields.io/github/v/release/Wordpressistic/bridgistic-claude-marketplace?label=release&color=2563eb" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--2.0--or--later-blue" alt="License: GPL-2.0-or-later"></a>
  <img src="https://img.shields.io/badge/WordPress-6.4%2B-21759b?logo=wordpress&logoColor=white" alt="WordPress 6.4+">
  <a href="https://www.npmjs.com/package/bridgistic-mcp-server"><img src="https://img.shields.io/npm/v/bridgistic-mcp-server?label=npm" alt="npm: bridgistic-mcp-server"></a>
</p>

<p align="center">
  <a href="https://bridgistic.app">Website</a> ·
  <a href="https://github.com/Wordpressistic/bridgistic-claude-marketplace/releases/latest">Marketplace releases</a> ·
  <a href="https://github.com/Wordpressistic/bridgistic/blob/main/docs/CONNECT_BRIDGISTIC.md">Connection guide</a> ·
  <a href="https://github.com/Wordpressistic/bridgistic">Source repository</a>
</p>

---

This is the **official marketplace listing repository** for [Bridgistic](https://bridgistic.app). Use `/plugin marketplace add Wordpressistic/bridgistic-claude-marketplace` to register it in Claude Code. The Claude Code distribution here is maintained alongside [Wordpressistic/bridgistic](https://github.com/Wordpressistic/bridgistic), the source repository of the WordPress plugin.

> Development, issues and pull requests live in **[Wordpressistic/bridgistic](https://github.com/Wordpressistic/bridgistic)**.

## What Bridgistic does

Bridgistic lets Claude, ChatGPT, OpenAI Codex, Gemini CLI or any other MCP client work on a WordPress site without an administrator password. You install the free WordPress plugin and create a least-privilege key. Every request is HMAC-signed and checked against that key's scopes. Destructive operations can be dry-run, held for your approval and snapshotted first, and every request is recorded in the audit log. The MCP server provides 54 tools for posts, media, users, plugins, options, files, the database, WooCommerce, playbooks, schedules and snapshots.

## Choose the right package

| Component | Verified public version | Where to install |
| --- | --- | --- |
| WordPress plugin | v1.5.15 | [Download the latest WordPress plugin ZIP](https://github.com/Wordpressistic/bridgistic/releases/latest); install it on your WordPress site. |
| Claude Code plugin | v1.5.15 | Add this marketplace and install `bridgistic@bridgistic-marketplace`. |
| Claude Desktop extension | v1.5.9 embedded in the v1.5.11 release asset | [Download the pinned Desktop bundle](https://github.com/Wordpressistic/bridgistic/releases/download/v1.5.11/bridgistic.mcpb). |

The bundled MCP server is a separate component: its offline handshake reports v1.5.4, matching the server in the canonical v1.5.15 Claude package. These components are versioned separately. The v1.5.15 WordPress release does not include a Desktop bundle; use the pinned download until a newer bundle is published.

## Install

**First, the WordPress plugin.** Download the `bridgistic-wordpress-plugin.zip` asset from the [latest release](https://github.com/Wordpressistic/bridgistic/releases/latest) or from [bridgistic.app](https://bridgistic.app). Upload it under **Plugins → Add New → Upload Plugin** and activate it. Then create a **Read-only** key under **Bridgistic → AI / MCP Connections**.

**Claude Desktop (one-click, no Node.js).** Download [`bridgistic.mcpb`](https://github.com/Wordpressistic/bridgistic/releases/download/v1.5.11/bridgistic.mcpb) from the v1.5.11 release and double-click it. The desktop bundle manifest reports v1.5.9. When prompted, enter your site URL, Key ID and Secret.

**Claude Code (plugin marketplace).**

```text
/plugin marketplace add Wordpressistic/bridgistic-claude-marketplace
/plugin install bridgistic@bridgistic-marketplace
```

Then set `BRIDGISTIC_SITE_URL`, `BRIDGISTIC_KEY_ID` and `BRIDGISTIC_KEY_SECRET` in your environment.

**Other MCP clients.** Run `npx -y bridgistic-mcp-server` with the same three environment variables. Remote-only clients such as ChatGPT can connect through Bridgistic Cloud (public beta) from **WP Admin → Bridgistic → Bridgistic Cloud**.

Verify any client by asking it to run `bridgistic_get_site_info`.

## What's in this repository

| Path | Listing |
| --- | --- |
| [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | Claude Code plugin marketplace (`bridgistic-marketplace`) |
| [`plugins/bridgistic`](plugins/bridgistic) | Claude Code plugin: bundled MCP server, example configs and install scripts |

## Free and Pro

The WordPress plugin, local MCP server and Claude Code installation are free and open source. New Bridgistic Pro subscriptions are **$12/month** for one license covering **three sites**, with checkout through **Stripe**. Existing yearly and lifetime licenses keep their current terms and entitlements. See the [official pricing page](https://bridgistic.app/#pricing) and [feature guide](https://bridgistic.app/features) for the current terms and shipped entitlements.

## Maintainer validation

From this repository, run `node --test scripts/marketplace.test.mjs`. This checks the listing and plugin manifests, the bundled server path, the documented install commands, and an offline MCP handshake and tool listing. Full WordPress, cloud and packaging verification belongs in the canonical source repository.

## Support and security

- Questions and bugs: [Wordpressistic/bridgistic issues](https://github.com/Wordpressistic/bridgistic/issues)
- Security reports: **hello@insightistic.com** (see [SECURITY.md](SECURITY.md)); please don't open public issues for them
- Purchases and refunds: [Bridgistic support](https://bridgistic.app/support)

## License

[GPL-2.0-or-later](LICENSE).

---

<p align="center">
  Built by <strong>WordPressistic LLC</strong>, 1209 Mountain Road PL NE, STE N, Albuquerque, NM 87110, United States<br>
  <a href="https://bridgistic.app">bridgistic.app</a> ·
  <a href="https://github.com/wordpressistic">GitHub</a> ·
  <a href="https://x.com/wordpressistic">X</a> ·
  <a href="https://www.linkedin.com/company/wordpressistic">LinkedIn</a> ·
  <a href="https://www.youtube.com/@wordpressistic">YouTube</a>
</p>
