import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CATEGORIES, PROJECTS } from '../src/data/projects.js';
import { localizeProjects } from '../src/i18n/localize.js';
import { features } from '../src/data/showcase.js';

test('every project has a unique address, a public destination and a local preview', () => {
  assert.equal(new Set(PROJECTS.map(p => p.id)).size, PROJECTS.length);
  for (const lang of ['en', 'de', 'ar']) {
    const projects = localizeProjects(lang);
    for (const project of projects) {
      assert.ok(['live', 'demo', 'source'].includes(project.status));
      assert.equal(project.locale, lang);
      assert.equal(new URL(project.url, 'https://amerkallajo.github.io').protocol, 'https:');
      if (project.preview || project.url.startsWith('/previews/')) {
        const html = readFileSync('public' + (project.preview || project.url), 'utf8');
        assert.ok(html.includes('<html lang="' + lang + '"'), project.id);
        if (lang === 'ar') assert.ok(html.includes('dir="rtl"'), project.id);
      } else {
        assert.ok(project.codes.includes(lang.toUpperCase()), project.id);
      }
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

test('each project has a distinct preview in each portfolio language', () => {
  const versions = ['en', 'de', 'ar'].map(localizeProjects);
  for (const { id } of PROJECTS) {
    const localized = versions.map(items => items.find(entry => entry.id === id));
    assert.equal(new Set(localized.map(p => p.image)).size, 3, id);
    assert.equal(new Set(localized.map(p => p.url)).size, 3, id);
  }
});

test('the public selection starts with the garden and all filters contain projects', () => {
  for (const lang of ['ar', 'en', 'de']) {
    const projects = localizeProjects(lang);
    assert.equal(projects[0].id, 'victory-garden');
    assert.ok(projects.some(item => item.id === 'snowbell-cafe'));
    assert.ok(!projects.some(item => ['luma-atelier', 'swarm'].includes(item.id)));
    for (const { id } of CATEGORIES) {
      if (id !== 'all') assert.ok(projects.some(item => item.category === id), id);
    }
  }
});
