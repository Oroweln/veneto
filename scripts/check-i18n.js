// Verifies translation coverage beyond what `npm run check` sees:
// - every m.key() and msg('literal') used in the code exists in English (the base locale)
// - every key built at runtime from a data id (msg(`content.industries.${id}.name`) …) exists
// - Italian has exactly the English keys, and no message is empty
// Usage: node scripts/check-i18n.js
// @ts-check
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'src');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'i18n-check-'));

/**
 * Copy TS data modules to a temp dir with explicit extensions so Node can strip types and load them.
 * @param {string} rel path relative to src/
 * @returns {Promise<any>}
 */
async function load(rel) {
	const files = [rel];
	const seen = new Set();
	for (let f = files.pop(); f !== undefined; f = files.pop()) {
		if (seen.has(f)) continue;
		seen.add(f);
		let code = fs.readFileSync(path.join(src, f), 'utf8');
		code = code.replace(/^import type .*$/gm, '');
		code = code.replace(/from '(\.\/[^']+)'/g, (m, p) => {
			files.push(path.join(path.dirname(f), p + '.ts'));
			return `from '${p}.ts'`;
		});
		const out = path.join(tmp, f);
		fs.mkdirSync(path.dirname(out), { recursive: true });
		fs.writeFileSync(out, code);
	}
	return import(pathToFileURL(path.join(tmp, rel)).href);
}

const { INDUSTRIES } = await load('lib/data/industries.ts');
const { PROVINCES } = await load('lib/data/provinces.ts');
const { COMPANIES } = await load('lib/data/companies.ts');
const { SLIDES } = await load('lib/data/billboards.ts');
const { SECTIONS, MAIN_NAV, PLATFORM_MENU, ECOSYSTEM_MENU } = await load('lib/data/nav.ts');
fs.rmSync(tmp, { recursive: true, force: true });

/**
 * @param {string} locale
 * @returns {Record<string, string>}
 */
const read = (locale) => {
	const { $schema, ...messages } = JSON.parse(fs.readFileSync(path.join(root, `messages/${locale}.json`), 'utf8'));
	return messages;
};
const en = read('en');
const it = read('it');

/**
 * Same rule as msg() in src/lib/i18n.ts: dots and hyphens become underscores.
 * @param {string} key
 */
const flat = (key) => key.replace(/[.-]/g, '_');

/** @type {string[]} */
const problems = [];
/**
 * @param {string} key
 * @param {string} [where]
 */
const expect = (key, where = '') => key in en || problems.push(`missing message "${key}"${where}`);

// 1. Static keys used in components and routes.
/**
 * @param {string} d
 * @returns {string[]}
 */
const walk = (d) =>
	fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
		const p = path.join(d, e.name);
		if (e.isDirectory()) return e.name === 'paraglide' ? [] : walk(p);
		return /\.(svelte|ts)$/.test(p) ? [p] : [];
	});
for (const file of walk(src)) {
	const code = fs.readFileSync(file, 'utf8');
	const where = ` used in ${path.relative(root, file)}`;
	for (const match of code.matchAll(/\bm\.(\w+)\(/g)) expect(match[1], where);
	for (const match of code.matchAll(/\bmsg\('([\w.-]+)'/g)) expect(flat(match[1]), where);
}

// 2. Keys built at runtime from data ids.
/** @param {string} key */
const data = (key) => expect(flat(key));
for (const i of INDUSTRIES) ['name', 'intro'].forEach((f) => data(`content.industries.${i.id}.${f}`));
for (const p of PROVINCES) ['role', 'summary'].forEach((f) => data(`content.provinces.${p.id}.${f}`));
for (const c of COMPANIES) {
	data(`content.companies.${c.slug}.description`);
	c.lookingFor.forEach((/** @type {string} */ n) => data(`content.needs.${n}`));
}
for (const s of SLIDES) ['kicker', 'headline', 'sub', 'cta'].forEach((f) => data(`content.billboards.${s.id}.${f}`));
for (const s of SECTIONS) ['name', 'short'].forEach((f) => data(`sections.${s.key}.${f}`));
for (const n of [...ECOSYSTEM_MENU, ...MAIN_NAV, ...PLATFORM_MENU]) data(`nav.items.${n.key}`);

// 3. Italian mirrors English, and nothing is empty.
for (const k of Object.keys(en)) if (!(k in it)) problems.push(`Italian is missing "${k}"`);
for (const k of Object.keys(it)) if (!(k in en)) problems.push(`Italian has "${k}", which English doesn't`);
for (const [name, dict] of [['English', en], ['Italian', it]]) {
	for (const [k, v] of Object.entries(dict)) {
		if (k !== 'common_draftNotice' && String(v).trim() === '') problems.push(`empty ${name} message "${k}"`);
	}
}

if (problems.length) {
	console.error([...new Set(problems)].join('\n'));
	console.error(`\n${new Set(problems).size} problem(s).`);
	process.exit(1);
}
console.log(`i18n OK: ${Object.keys(en).length} messages in English and Italian, all keys in use are defined.`);
