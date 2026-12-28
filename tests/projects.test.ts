import {test} from 'node:test';
import assert from 'node:assert/strict';
import chronoair from '../src/content/projects/chronoair.ts';
import resource from '../src/content/projects/resource.ts';
import jogo from '../src/content/projects/jogo.ts';
import {commands} from '../src/lib/terminal.ts';

for (const [slug, study] of Object.entries({chronoair, resource, jogo})) {
  test(`${slug} has bilingual copy, pinned sources and a terminal command`, () => {
    assert.ok(commands.includes('cd ' + slug));
    assert.match(study.revision, /^[0-9a-f]{40}$/);
    for (const pair of [study.lead, study.intro, study.result]) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every(value => value.trim()));
    }
    for (const row of study.decisions) {
      assert.equal(row.length, 5);
      assert.ok(row.every(value => value.trim()));
    }
    for (const path of [...study.paths, ...study.decisions.map(row => row[4])]) {
      assert.match(path, /^[\w./-]+(?:#L[1-9]\d*)?$/);
    }
  });
}
