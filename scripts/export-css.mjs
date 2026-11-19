#!/usr/bin/env node
// Zero dependencies. Only design-comment spans may change; CSS is never reformatted.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const whitespace = c => /[\t\n\f\r ]/.test(c ?? '');
const nameChar = c => c !== undefined && /[\w\-\u0080-\uffff]/u.test(c);

function escapeEnd(css, start) {
  let end = start + 1;
  if (/[0-9a-f]/i.test(css[end] ?? '')) {
    let count = 0;
    while (count++ < 6 && /[0-9a-f]/i.test(css[end] ?? '')) end++;
    if (css[end] === '\r' && css[end + 1] === '\n') end += 2;
    else if (whitespace(css[end])) end++;
    return end;
  }
  return Math.min(css.length, end + (css[end] === '\r' && css[end + 1] === '\n' ? 2 : 1));
}

function decodeName(name) {
  return name.replace(/\\([0-9a-f]{1,6})(?:\r\n|[\t\n\f\r ])?|\\([^\r\n\f])/gi,
    (_, hex, char) => hex ? String.fromCodePoint(Math.min(parseInt(hex, 16) || 0xfffd, 0x10ffff)) : char);
}

// CSS strings, escapes and unquoted url() are opaque: comment-like data is not a comment.
export function comments(css) {
  const spans = [];
  for (let i = 0; i < css.length;) {
    if (css.startsWith('/*', i)) {
      const end = css.indexOf('*/', i + 2);
      if (end < 0) throw new Error(`Unterminated CSS comment at offset ${i}`);
      spans.push({ start: i, end: end + 2, design: /@design\b/i.test(css.slice(i + 2, end)) });
      i = end + 2;
    } else if (css[i] === '"' || css[i] === "'") {
      const quote = css[i++];
      let closed = false;
      while (i < css.length) {
        if (css[i] === '\\') i = escapeEnd(css, i);
        else if (css[i++] === quote) { closed = true; break; }
      }
      if (!closed) throw new Error('Unterminated CSS string');
    } else if (nameChar(css[i]) || css[i] === '\\') {
      const start = i;
      while (nameChar(css[i]) || css[i] === '\\') i = css[i] === '\\' ? escapeEnd(css, i) : i + 1;
      if (decodeName(css.slice(start, i)).toLowerCase() === 'url' && css[i] === '(') {
        let next = i + 1;
        while (whitespace(css[next])) next++;
        if (css[next] !== '"' && css[next] !== "'") {
          i = next;
          while (i < css.length && css[i] !== ')') i = css[i] === '\\' ? escapeEnd(css, i) : i + 1;
          if (i === css.length) throw new Error('Unterminated CSS url()');
          i++;
        }
      }
    } else i++;
  }
  return spans;
}

function replacement(css, span) {
  // Inline comments can separate tokens without introducing a descendant selector.
  // Keep an empty lexical separator only when neither neighbour is whitespace.
  return span.start === 0 || span.end === css.length || whitespace(css[span.start - 1]) || whitespace(css[span.end]) ? '' : '/**/';
}

function replaceSpans(css, spans) {
  let cursor = 0;
  let output = '';
  for (const span of spans) {
    output += css.slice(cursor, span.start) + replacement(css, span);
    cursor = span.end;
  }
  return output + css.slice(cursor);
}

// Normalize comments only, preserving every character of rules, strings and whitespace.
function signature(css) { return replaceSpans(css, comments(css)); }

export function exportCss(css) {
  const tasks = comments(css).filter(span => span.design);
  const output = replaceSpans(css, tasks);
  assert.equal(comments(output).some(span => span.design), false, 'Design comment remains');
  assert.equal(signature(output), signature(css), 'CSS lexical equivalence check failed');
  return { css: output, removed: tasks.length };
}

function selfTest() {
  const cases = [
    ['/* @design\n任务\n */\na { color: red; }', '\na { color: red; }'],
    ['/* 技术 */\n/* @design A */\na{}', '/* 技术 */\n\na{}'],
    ['a/* @design inline */.b{color:red}', 'a/**/.b{color:red}'],
    ['a{--x:red/* @design */blue}', 'a{--x:red/**/blue}'],
    ['a{content:"/* @design literal */"}', 'a{content:"/* @design literal */"}'],
    ["a{content:'escaped\\\'/* @design literal */'}", "a{content:'escaped\\\'/* @design literal */'}"],
    ['a{background:url(data:text/plain,/*@design*/)}', 'a{background:url(data:text/plain,/*@design*/)}'],
    ['a{background:u\\72l(data:text/plain,/*@design*/)}', 'a{background:u\\72l(data:text/plain,/*@design*/)}'],
    ['a{background:url("x/*@design*/")}/* @design tail */', 'a{background:url("x/*@design*/")}'],
    ['\ufeff/* @design */\r\na{}', '\ufeff\r\na{}'],
    ['a{}/* @design */\n/* @design */b{}', 'a{}\nb{}'],
    ['a{--text:1;/* @design */--other:2}', 'a{--text:1;/**/--other:2}'],
  ];
  for (const [input, expected] of cases) {
    const output = exportCss(input).css;
    assert.equal(output, expected);
    assert.equal(exportCss(output).css, output, 'Export is not idempotent');
  }
  assert.throws(() => exportCss('/* @design'), /Unterminated/);
  assert.throws(() => exportCss('a{content:"unfinished}'), /Unterminated/);
  console.log(`Passed ${cases.length + 2} export checks.`);
}

async function main(args) {
  if (args.length === 1 && args[0] === '--self-test') return selfTest();
  if (args.length > 2 || args.some(arg => arg.startsWith('--'))) {
    throw new Error('Usage: node scripts/export-css.mjs [input.css] [output.css] | --self-test');
  }
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const input = resolve(args[0] ?? resolve(root, '美化要求模板.css'));
  const output = resolve(args[1] ?? resolve(root, 'dist/theme.css'));
  if (input.toLowerCase() === output.toLowerCase()) throw new Error('Input and output must be different files');
  const result = exportCss(await readFile(input, 'utf8'));
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, result.css, 'utf8');
  assert.equal(await readFile(output, 'utf8'), result.css, 'Output read-back mismatch');
  console.log(`Exported ${output}; removed ${result.removed} design comments. CSS lexical equivalence verified.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
