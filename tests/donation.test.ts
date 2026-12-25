import assert from 'node:assert/strict';
import test from 'node:test';
import { createDonationState, dispatchDonation, type DonationState } from '../src/lib/donation.ts';

function assertInventory(state: DonationState) {
  const reserved = state.requests.filter((request) => ['proposed', 'accepted', 'sent'].includes(request.status))
    .reduce((sum, request) => sum + request.quantity, 0);
  const donated = state.requests.filter((request) => request.status === 'received')
    .reduce((sum, request) => sum + request.quantity, 0);
  assert.equal(state.reservedUnits, reserved);
  assert.equal(state.donatedUnits, donated);
  assert.equal(state.availableUnits + state.reservedUnits + state.donatedUnits, state.totalUnits);
  assert.ok(state.availableUnits >= 0 && state.reservedUnits >= 0 && state.donatedUnits >= 0);
}

test('proposal reserves stock atomically and prevents overbooking across proposals', () => {
  const initial = createDonationState(10);
  const first = dispatchDonation(initial, { type: 'propose', quantity: 7 });
  assert.deepEqual([first.availableUnits, first.reservedUnits, first.donatedUnits], [3, 7, 0]);
  assert.equal(dispatchDonation(first, { type: 'propose', quantity: 4 }), first);
  const second = dispatchDonation(first, { type: 'propose', quantity: 3 });
  assert.equal(second.availableUnits, 0);
  assert.notEqual(second.requests[0].id, second.requests[1].id);
  assert.equal(initial.requests.length, 0);
  assert.equal(initial.availableUnits, 10);
  assertInventory(first);
  assertInventory(second);
});

test('accepted and sent stock stays reserved; receipt records a donation only once', () => {
  let state = dispatchDonation(createDonationState(), { type: 'propose', quantity: 4 });
  const id = state.requests[0].id;
  for (const type of ['accept', 'send', 'receive'] as const) {
    const previous = state;
    state = dispatchDonation(state, { type, id });
    assertInventory(state);
    assert.notEqual(state, previous);
    assert.equal(state.availableUnits, 6);
    if (type !== 'receive') assert.deepEqual([state.reservedUnits, state.donatedUnits], [4, 0]);
  }
  assert.deepEqual([state.reservedUnits, state.donatedUnits], [0, 4]);
  assert.equal(dispatchDonation(state, { type: 'receive', id }), state);
  assert.equal(dispatchDonation(state, { type: 'expire', id }), state);
});

test('expiry releases proposed or accepted units and permits a new reservation', () => {
  for (const accepted of [false, true]) {
    let state = dispatchDonation(createDonationState(5), { type: 'propose', quantity: 5 });
    const id = state.requests[0].id;
    if (accepted) state = dispatchDonation(state, { type: 'accept', id });
    state = dispatchDonation(state, { type: 'expire', id });
    assert.equal(state.requests[0].status, 'expired');
    assert.deepEqual([state.availableUnits, state.reservedUnits, state.donatedUnits], [5, 0, 0]);
    assert.equal(dispatchDonation(state, { type: 'expire', id }), state);
    assert.equal(dispatchDonation(state, { type: 'accept', id }), state);
    state = dispatchDonation(state, { type: 'propose', quantity: 5 });
    assertInventory(state);
    assert.equal(state.requests.length, 2);
  }
});

test('invalid ordering and missing requests cannot change inventory', () => {
  const proposed = dispatchDonation(createDonationState(), { type: 'propose', quantity: 2 });
  const id = proposed.requests[0].id;
  assert.equal(dispatchDonation(proposed, { type: 'send', id }), proposed);
  assert.equal(dispatchDonation(proposed, { type: 'receive', id }), proposed);
  assert.equal(dispatchDonation(proposed, { type: 'accept', id: 'missing' }), proposed);
  const accepted = dispatchDonation(proposed, { type: 'accept', id });
  assert.equal(dispatchDonation(accepted, { type: 'accept', id }), accepted);
  const sent = dispatchDonation(accepted, { type: 'send', id });
  assert.equal(dispatchDonation(sent, { type: 'expire', id }), sent);
  assert.equal(dispatchDonation(sent, { type: 'send', id }), sent);
  assertInventory(sent);
});

test('quantities are positive safe integers and starting inventory is validated', () => {
  const state = createDonationState();
  for (const quantity of [0, -1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(dispatchDonation(state, { type: 'propose', quantity }), state);
  }
  for (const total of [-1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => createDonationState(total), RangeError);
  }
  assertInventory(createDonationState(0));
});

test('reset restores the configured inventory and clears the local session', () => {
  const state = dispatchDonation(createDonationState(6), { type: 'propose', quantity: 3 });
  assert.deepEqual(dispatchDonation(state, { type: 'reset' }), createDonationState(6));
});
