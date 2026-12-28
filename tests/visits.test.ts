import {test} from 'node:test';
import assert from 'node:assert/strict';
import {visitProject} from '../src/lib/achievements.ts';

test('the project tour counts each case once across languages and ignores unknown paths',()=>{
  for(const url of ['/pt/','/en/projetos/demo/','/pt/projetos/chronoair/','/en/projetos/chronoair/','/pt/projetos/jogo/']){
    assert.equal(visitProject(url),false);
  }
  assert.equal(visitProject('/en/projetos/resource/'),true);
  assert.equal(visitProject('/pt/projetos/resource/'),false);
});
