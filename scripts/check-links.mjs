#!/usr/bin/env node
/**
 * Checks the site the way a visitor and a search engine meet it: every internal
 * link resolves, every fragment points at something that exists, every page has
 * a title, a description and one h1, and every image has alt text.
 *
 * No dependencies. Run it with `node scripts/check-links.mjs`.
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.argv[2] ?? new URL('..', import.meta.url).pathname);
const problems = [];
const report = (file, message) => problems.push(`${path.relative(ROOT, file)}: ${message}`);

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? (m[2] ?? m[3]) : null;
};

const textOf = (html, tag) => {
  const m = html.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
};

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const files = await walk(ROOT);
const pages = files.filter((f) => f.endsWith('.html'));
const idsByPage = new Map();

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  idsByPage.set(page, new Set([...html.matchAll(/\bid\s*=\s*"([^"]+)"/g)].map((m) => m[1])));

  if (!textOf(html, 'title')) report(page, 'no <title>');
  if (!/<meta[^>]+name\s*=\s*"description"[^>]+content\s*=\s*"[^"]+"/i.test(html)) {
    report(page, 'no meta description');
  }
  const h1s = html.match(/<h1\b/gi) ?? [];
  if (h1s.length !== 1) report(page, `${h1s.length} h1 elements, expected 1`);
  if (!/<html[^>]+lang\s*=/i.test(html)) report(page, '<html> has no lang');
}

for (const page of pages) {
  const html = await readFile(page, 'utf8');

  for (const img of html.match(/<img\b[^>]*>/gi) ?? []) {
    if (attr(img, 'alt') === null) report(page, `image without alt: ${img.slice(0, 60)}`);
  }

  for (const m of html.matchAll(/\b(?:href|src)\s*=\s*"([^"]*)"/gi)) {
    const url = m[1].trim();
    if (!url || /^(https?:|mailto:|tel:|data:|#$)/i.test(url)) continue;

    if (url.startsWith('#')) {
      const id = url.slice(1);
      if (!idsByPage.get(page).has(id)) report(page, `fragment ${url} has no target on this page`);
      continue;
    }

    const [rawPath, fragment] = url.split('#');
    const target = path.resolve(path.dirname(page), rawPath);
    if (!existsSync(target)) {
      report(page, `broken link: ${url}`);
      continue;
    }
    if (fragment && target.endsWith('.html') && idsByPage.has(target)) {
      if (!idsByPage.get(target).has(fragment)) report(page, `fragment ${url} has no target`);
    }
  }
}

const count = pages.length;
if (problems.length) {
  console.error(`${problems.length} problem(s) across ${count} page(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`${count} pages checked, no problems.`);
