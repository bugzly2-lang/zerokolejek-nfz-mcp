#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for the Zero kolejek NFZ MCP server.
 * Remote endpoint: https://zerokolejek.pl/api/mcp
 * Homepage: https://zerokolejek.pl
 */
import readline from 'node:readline';

const ENDPOINT = process.env.ZEROKOLEJEK_MCP_URL || 'https://zerokolejek.pl/api/mcp';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      }) + '\n'
    );
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(msg),
    });

    if (res.status === 202 || res.status === 204) return;

    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (msg.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: msg.id,
          error: { code: -32603, message: `Upstream error: ${err.message}` },
        }) + '\n'
      );
    }
  }
});
