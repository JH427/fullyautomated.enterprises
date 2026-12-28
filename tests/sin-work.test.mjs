import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const path of ['dist/index.html', 'dist/work/index.html']) {
  test(`SIN is the first standalone project in ${path}`, () => {
    const page = readFileSync(path, 'utf8');
    const projects = [...page.matchAll(/<article class="work-row" id="([^"]+)">([\s\S]*?)<\/article>/g)];
    assert.deepEqual(projects.map(([, id]) => id), ['sin', 'horizon-code', 'sloperator', 'golfbench']);
    assert.match(projects[0][2], /<h3>SIN<\/h3>/);
    assert.match(projects[0][2], /href="https:\/\/github\.com\/JH427\/SIN"/);
    if (path === 'dist/index.html') assert.match(projects[0][2], /href="\/work#sin"/);
    else assert.match(projects[0][2], /35B decoder experiment is separate/);
  });
}
