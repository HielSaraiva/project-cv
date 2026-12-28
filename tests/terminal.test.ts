import {test} from 'node:test';
import assert from 'node:assert/strict';
import {complete,CommandHistory} from '../src/lib/terminal.ts';
test('completion respects command prefixes and leaves empty Tab for keyboard navigation',()=>{
  assert.deepEqual(complete(''),[]);
  assert.deepEqual(complete('CD c'),['cd chronoair']);
  assert.deepEqual(complete('lang '),['lang pt','lang en']);
});
test('history restores a draft and bounds previous input',()=>{
  const h=new CommandHistory();
  for(let i=0;i<60;i++) h.add(String(i));
  assert.equal(h.move(-1,'unfinished'),'59');
  assert.equal(h.move(1,''),'unfinished');
  assert.equal(h.list().split('\n').length,50);
});
test('Tab discovers the simulated deploy and Flux shortcuts',()=>{
  assert.deepEqual(complete('sudo'),['sudo deploy']);
  assert.deepEqual(complete('flux '),['flux wave','flux nap','flux coffee']);
});
