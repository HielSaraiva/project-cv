import assert from 'node:assert/strict';
import test from 'node:test';
import { createChronoState, dispatchChrono } from '../src/lib/chrono.ts';

test('a simultaneous batch queues three distinct simulated commands without mutating input', () => {
  const initial = createChronoState();
  const queued = dispatchChrono(initial, { type: 'enqueue-batch' });
  assert.equal(initial.queuedCommands.length, 0);
  assert.equal(queued.isSimulation, true);
  assert.equal(queued.queuedCommands.length, 3);
  assert.equal(new Set(queued.queuedCommands.map((command) => command.id)).size, 3);
  assert.deepEqual(queued.queuedCommands.map((command) => command.submittedAtStep), [0, 0, 0]);
  assert.ok(queued.queuedCommands.every((command) => command.stage === 'queued'));
});

test('commands visit each explanatory stage before completing in FIFO order', () => {
  let state = dispatchChrono(createChronoState(), { type: 'enqueue-batch' });
  const ids = state.queuedCommands.map((command) => command.id);
  for (const id of ids) {
    for (const stage of ['processing', 'mqtt', 'esp32']) {
      state = dispatchChrono(state, { type: 'advance' });
      assert.equal(state.activeCommand?.id, id);
      assert.equal(state.activeCommand?.stage, stage);
    }
    state = dispatchChrono(state, { type: 'advance' });
    assert.equal(state.activeCommand, null);
    assert.equal(state.completedCommands.at(-1)?.id, id);
    assert.equal(state.completedCommands.at(-1)?.stage, 'completed');
  }
  assert.equal(state.queuedCommands.length, 0);
  assert.deepEqual(state.completedCommands.map((command) => command.id), ids);
  assert.equal(dispatchChrono(state, { type: 'advance' }), state);
});

test('new submissions do not replace an active command and IDs remain unique', () => {
  let state = dispatchChrono(createChronoState(), { type: 'enqueue-batch' });
  state = dispatchChrono(state, { type: 'advance' });
  const active = state.activeCommand;
  state = dispatchChrono(state, { type: 'enqueue-batch' });
  assert.equal(state.activeCommand, active);
  assert.equal(state.queuedCommands.length, 5);
  assert.equal(new Set([active?.id, ...state.queuedCommands.map((command) => command.id)]).size, 6);
});

test('the IR diagnostic toggles pseudodata without changing command processing', () => {
  const initial = dispatchChrono(createChronoState(), { type: 'enqueue-batch' });
  const filtered = dispatchChrono(initial, { type: 'toggle-filter' });
  assert.equal(initial.irDiagnostic.filterEnabled, false);
  assert.equal(filtered.irDiagnostic.filterEnabled, true);
  assert.equal(filtered.irDiagnostic.status, 'filtered');
  assert.notDeepEqual(filtered.irDiagnostic.samples, initial.irDiagnostic.samples);
  assert.equal(filtered.queuedCommands, initial.queuedCommands);
  assert.match(filtered.irDiagnostic.description, /fictícia/);
  assert.match(filtered.irDiagnostic.description, /Não é uma medição real/);
  assert.deepEqual(dispatchChrono(filtered, { type: 'toggle-filter' }).irDiagnostic, initial.irDiagnostic);
});

test('reset clears the session and restores the initial diagnostic', () => {
  let state = dispatchChrono(createChronoState(), { type: 'enqueue-batch' });
  state = dispatchChrono(state, { type: 'advance' });
  state = dispatchChrono(state, { type: 'toggle-filter' });
  assert.deepEqual(dispatchChrono(state, { type: 'reset' }), createChronoState());
});
