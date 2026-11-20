#!/usr/bin/env node
// SillyTavern 1.19.0: getThemeObject / getNewTheme / applyTheme in power-user.js.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { exportCss } from './export-css.mjs';

export const colorKeys = Object.freeze([
  'main_text_color', 'italics_text_color', 'underline_text_color', 'quote_text_color',
  'blur_tint_color', 'chat_tint_color', 'user_mes_blur_tint_color',
  'bot_mes_blur_tint_color', 'shadow_color', 'border_color',
]);

export function buildTheme(source, config) {
  if (!config || typeof config !== 'object' || Array.isArray(config)) throw new Error('Config must be an object');
  const allowed = new Set(['name', ...colorKeys]);
  for (const key of Object.keys(config)) if (!allowed.has(key)) throw new Error(`Unknown config key: ${key}`);
  if (typeof config.name !== 'string' || !config.name.trim()) throw new Error('A non-empty theme name is required');
  const theme = { name: config.name.trim() };
  for (const key of colorKeys) {
    // The native main-color handler splits comma-separated rgba(); do not emit hex/color-mix/var().
    const value = config[key];
    // Omitted colors inherit the active native theme; the foundation imposes no palette.
    if (!Object.hasOwn(config, key)) continue;
    const match = typeof value === 'string' && value.match(/^rgba\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d*\.?\d+)\s*\)$/i);
    if (!match || match.slice(1, 4).some(v => +v > 255) || +match[4] > 1) {
      throw new Error(`${key} must be rgba(r, g, b, a), RGB 0–255 and alpha 0–1`);
    }
    theme[key] = `rgba(${+match[1]}, ${+match[2]}, ${+match[3]}, ${+match[4]})`;
  }
  const output = exportCss(source);
  theme.custom_css = output.css;
  const json = JSON.stringify(theme, null, 2) + '\n';
  assert.deepEqual(JSON.parse(json), theme);
  return { theme, css: output.css, json, removed: output.removed };
}

function selfTest() {
  const config = { name: '测试主题', ...Object.fromEntries(colorKeys.map(key => [key, 'rgba(20, 30, 40, 0.5)'])) };
  const source = '/* @design task */\n.a{content:"quote \\\"";color:var(--SmartThemeBodyColor)}';
  const built = buildTheme(source, config);
  assert.equal(built.css, exportCss(source).css);
  assert.equal(JSON.parse(built.json).custom_css, built.css);
  assert.deepEqual(Object.keys(built.theme), ['name', ...colorKeys, 'custom_css']);
  assert.throws(() => buildTheme(source, { ...config, extension_settings: {} }), /Unknown/);
  assert.throws(() => buildTheme(source, { ...config, main_text_color: '#fff' }), /rgba/);
  assert.throws(() => buildTheme(source, { ...config, quote_text_color: 'rgba(256, 0, 0, 1)' }), /rgba/);
  assert.throws(() => buildTheme(source, { ...config, border_color: 'rgba(0, 0, 0, 2)' }), /rgba/);
  assert.throws(() => buildTheme(source, { ...config, name: '' }), /name/);
  assert.deepEqual(Object.keys(buildTheme(source, { name: 'inherit colors' }).theme), ['name', 'custom_css']);
  const partial = buildTheme(source, { name: 'partial colors', quote_text_color: 'rgba(1, 2, 3, 1)' });
  assert.deepEqual(Object.keys(partial.theme), ['name', 'quote_text_color', 'custom_css']);
  assert.equal(partial.theme.quote_text_color, 'rgba(1, 2, 3, 1)');
  assert.throws(() => buildTheme(source, { name: 'explicit empty color', main_text_color: null }), /rgba/);
  console.log('Passed 12 theme export checks.');
}

async function main(args) {
  if (args.length === 1 && args[0] === '--self-test') return selfTest();
  if (args.length > 3 || args.some(arg => arg.startsWith('--'))) throw new Error('Usage: node scripts/export-theme.mjs [input.css] [config.json] [output-prefix] | --self-test');
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const input = resolve(args[0] ?? resolve(root, '美化要求模板.css'));
  const configPath = resolve(args[1] ?? resolve(root, 'theme.config.json'));
  const prefix = resolve(args[2] ?? resolve(root, 'dist/theme'));
  const cssPath = `${prefix}.css`, jsonPath = `${prefix}.json`;
  for (const output of [cssPath, jsonPath]) {
    if ([input, configPath].some(p => p.toLowerCase() === output.toLowerCase())) throw new Error('Output must not overwrite an input');
  }
  const result = buildTheme(await readFile(input, 'utf8'), JSON.parse(await readFile(configPath, 'utf8')));
  await mkdir(dirname(prefix), { recursive: true });
  await writeFile(cssPath, result.css, 'utf8');
  await writeFile(jsonPath, result.json, 'utf8');
  assert.equal(JSON.parse(await readFile(jsonPath, 'utf8')).custom_css, await readFile(cssPath, 'utf8'));
  console.log(`Exported ${cssPath} and ${jsonPath}; ${result.removed} design comments removed; embedded CSS verified.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
