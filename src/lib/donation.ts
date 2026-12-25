/** Local teaching model; these quantities never reach ReSource or a real inventory. */
export type DonationStatus = 'proposed' | 'accepted' | 'sent' | 'received' | 'expired';

export interface DonationRequest {
  readonly id: string;
  readonly quantity: number;
  readonly status: DonationStatus;
}

export interface DonationState {
  readonly isSimulation: true;
  readonly totalUnits: number;
  readonly availableUnits: number;
  /** Proposed, accepted and sent units remain reserved until receipt or expiry. */
  readonly reservedUnits: number;
  readonly donatedUnits: number;
  readonly requests: readonly DonationRequest[];
  readonly nextId: number;
}

export type DonationEvent =
  | { readonly type: 'propose'; readonly quantity: number }
  | { readonly type: 'accept' | 'send' | 'receive' | 'expire'; readonly id: string }
  | { readonly type: 'reset' };

export function createDonationState(totalUnits = 10): DonationState {
  if (!Number.isSafeInteger(totalUnits) || totalUnits < 0) {
    throw new RangeError('Simulated inventory must be a non-negative safe integer.');
  }
  return {
    isSimulation: true,
    totalUnits,
    availableUnits: totalUnits,
    reservedUnits: 0,
    donatedUnits: 0,
    requests: [],
    nextId: 1,
  };
}

/** Invalid transitions return the original state, without partial stock changes. */
export function dispatchDonation(state: DonationState, event: DonationEvent): DonationState {
  if (event.type === 'reset') return createDonationState(state.totalUnits);
  if (event.type === 'propose') {
    if (!Number.isSafeInteger(event.quantity) || event.quantity <= 0 || event.quantity > state.availableUnits) {
      return state;
    }
    return {
      ...state,
      availableUnits: state.availableUnits - event.quantity,
      reservedUnits: state.reservedUnits + event.quantity,
      requests: [...state.requests, { id: `donation-${state.nextId}`, quantity: event.quantity, status: 'proposed' }],
      nextId: state.nextId + 1,
    };
  }

  const request = state.requests.find((candidate) => candidate.id === event.id);
  if (!request) return state;
  let status: DonationStatus;
  switch (event.type) {
    case 'accept':
      if (request.status !== 'proposed') return state;
      status = 'accepted';
      break;
    case 'send':
      if (request.status !== 'accepted') return state;
      status = 'sent';
      break;
    case 'receive':
      if (request.status !== 'sent') return state;
      status = 'received';
      break;
    case 'expire':
      if (request.status !== 'proposed' && request.status !== 'accepted') return state;
      status = 'expired';
      break;
    default:
      return state;
  }

  const released = status === 'expired' ? request.quantity : 0;
  const delivered = status === 'received' ? request.quantity : 0;
  return {
    ...state,
    availableUnits: state.availableUnits + released,
    reservedUnits: state.reservedUnits - released - delivered,
    donatedUnits: state.donatedUnits + delivered,
    requests: state.requests.map((candidate) => candidate.id === request.id ? { ...candidate, status } : candidate),
  };
}
