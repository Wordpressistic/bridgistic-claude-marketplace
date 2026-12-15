import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const json = (file) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));
const marketplace = json('.claude-plugin/marketplace.json');
const entry = marketplace.plugins.find(({name}) => name === 'bridgistic');
const pluginRoot = path.resolve(root, entry.source);
const plugin = json(path.join(entry.source, '.claude-plugin/plugin.json'));
const mcp = json(path.join(entry.source, plugin.mcpServers)).mcpServers.bridgistic;
const bundledServer = path.resolve(pluginRoot, mcp.args[0].replace('${CLAUDE_PLUGIN_ROOT}/', ''));

test('the official listing and packaged Claude Code plugin agree', () => {
  assert.equal(marketplace.name, 'bridgistic-marketplace');
  assert.equal(entry.source, './plugins/bridgistic');
  assert.equal(plugin.name, entry.name);
  assert.equal(plugin.version, '1.6.1');
  assert.equal(entry.version, '1.6.1');
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  assert.equal(plugin.version, entry.version);
  assert.equal(mcp.command, 'node');
  assert.equal(bundledServer, path.join(pluginRoot, 'server/index.js'));
  assert.ok(statSync(bundledServer).isFile());
  assert.deepEqual(Object.keys(mcp.env).sort(), [
    'BRIDGISTIC_CONNECTIONS',
    'BRIDGISTIC_KEY_ID',
    'BRIDGISTIC_KEY_SECRET',
    'BRIDGISTIC_SITE_URL',
  ]);
});

test('both readmes show the install commands for this marketplace', () => {
  for (const file of ['README.md', 'plugins/bridgistic/README.md']) {
    const content = readFileSync(path.join(root, file), 'utf8');
    assert.ok(content.includes('/plugin marketplace add Wordpressistic/bridgistic-claude-marketplace'));
    assert.ok(content.includes('/plugin install bridgistic@bridgistic-marketplace'));
  }
});

test('the packaged server handshakes and lists WordPress tools offline', () => {
  const requests = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'marketplace-smoke', version: '1.0.0' },
    } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
  ];
  const result = spawnSync(process.execPath, [bundledServer], {
    input: requests.map((request) => JSON.stringify(request)).join('\n') + '\n',
    encoding: 'utf8',
    timeout: 10000,
    // Never inherit a real site, registry, credentials or Node injection options.
    env: {
      BRIDGISTIC_SITE_URL: 'https://example.invalid',
      BRIDGISTIC_KEY_ID: 'wpk_listing_smoke',
      BRIDGISTIC_KEY_SECRET: 'listing-smoke',
    },
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  const replies = result.stdout.trim().split('\n').map((line) => JSON.parse(line));
  const server = replies.find(({id}) => id === 1)?.result?.serverInfo;
  assert.equal(server?.name, 'bridgistic-mcp-server');
  assert.match(server.version, /^\d+\.\d+\.\d+$/);
  const tools = replies.find(({id}) => id === 2)?.result?.tools;
  assert.ok(Array.isArray(tools));
  assert.equal(tools.length, 54);
  assert.ok(tools.some(({name}) => name === 'bridgistic_get_site_info'));
  assert.ok(tools.some(({name}) => name === 'bridgistic_list_sites'));
});

test('current acquisition copy is monthly-only and keeps legacy terms', () => {
  const readme = readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.match(readme, /New Bridgistic Pro subscriptions are \*\*\$12\/month\*\*/);
  assert.match(readme, /Existing yearly and lifetime licenses keep their current terms and entitlements/);
  assert.doesNotMatch(readme, /\$99\/year|Paddle|\$49\.99/);
  assert.match(readme, /1,000 signed requests per site each UTC month/);
  assert.match(readme, /30 days of audit history/);
  assert.match(readme, /20 manual snapshots/);
  assert.match(readme, /support@bridgistic\.app/);
});
