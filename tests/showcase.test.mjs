import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PROJECTS } from '../src/data/projects.js';
import { localizeProjects } from '../src/i18n/localize.js';
import { features } from '../src/data/showcase.js';

test('every project has a unique address, a public destination and a local preview', () => {
  assert.equal(new Set(PROJECTS.map(p => p.id)).size, PROJECTS.length);
  for (const lang of ['en', 'de', 'ar']) {
    const projects = localizeProjects(lang);
    for (const project of projects) {
      assert.ok(['live', 'demo', 'source'].includes(project.status));
      assert.equal(new URL(project.url || project.source).protocol, 'https:');
      assert.ok(project.image && existsSync('public' + project.image), project.id);
    }
    const ids = features[lang];
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) {
      if (id === 'campaigns') continue;
      const project = projects.find(p => p.id === id);
      assert.equal(project?.locale, lang, id);
      assert.ok(project.url && project.codes.includes(lang.toUpperCase()));
    }
  }
});
