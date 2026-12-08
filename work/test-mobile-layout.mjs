import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

assert.match(html, /\/\* mobile-390-optimizations \*\//, 'mobile optimization layer is missing');
assert.match(html, /@media\(max-width:600px\)[\s\S]*?:root\{--header:64px\}/, 'mobile header must be 64px');
assert.match(html, /\.hero-actions\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/, 'hero actions must use a two-column mobile grid');
assert.match(html, /\.hero-actions \.btn:first-child\{grid-column:1\/-1[^}]*\}/, 'primary CTA must span both columns');
assert.match(html, /\.projects,\.letters\{display:flex;overflow-x:auto;scroll-snap-type:x mandatory/, 'projects and letters must become snap galleries');
assert.match(html, /\.project,\.letter-card\{scroll-snap-align:start\}/, 'gallery cards must snap to their leading edge');
assert.match(html, /\.project\{flex:0 0 84vw\}/, 'project cards must leave a visible preview of the next slide');
assert.match(html, /\.float-toggle\{width:50px;height:50px[^}]*\}/, 'floating messenger button must be 50px');
assert.match(html, /\.float\.context-hidden\{opacity:0;pointer-events:none/, 'floating messenger needs a non-overlap state');
assert.match(html, /floatObscured/, 'context observer for floating messenger is missing');

console.log('Mobile layout contract: PASS');
