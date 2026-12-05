import { buildSteps, getAmbulance } from '../lib/route.js';

export const initialState = {
  screen: 'intro', // intro | search | detail | step | wrong | arrived
  destId: null,
  steps: [],
  stepIndex: 0,
  actualFloor: null, // poschodie zadané na obrazovke „Nesprávne poschodie“
};

const liftIndex = (steps) => steps.findIndex((s) => s.kind === 'lift');

export function reducer(state, action) {
  switch (action.type) {
    case 'GO':
      return { ...initialState, screen: action.screen };

    case 'SELECT_DEST':
      return { ...initialState, screen: 'detail', destId: action.id };

    case 'START':
      return {
        ...state,
        screen: 'step',
        steps: buildSteps(getAmbulance(state.destId)),
        stepIndex: 0,
        actualFloor: null,
      };

    case 'NEXT':
      if (state.stepIndex >= state.steps.length - 1) return { ...state, screen: 'arrived' };
      return { ...state, stepIndex: state.stepIndex + 1 };

    // PP02: „Nie som na správnom poschodí“
    case 'NOT_ON_FLOOR':
      return { ...state, screen: 'wrong', actualFloor: null };

    case 'SET_FLOOR': {
      const target = getAmbulance(state.destId).floor;
      if (action.floor === target) {
        // Používateľ je na správnom poschodí, pokračuje krokom po výťahu.
        return { ...state, screen: 'step', stepIndex: liftIndex(state.steps) + 1, actualFloor: null };
      }
      return { ...state, actualFloor: action.floor };
    }

    case 'RECALC': {
      const full = buildSteps(getAmbulance(state.destId));
      return { ...state, screen: 'step', steps: full.slice(liftIndex(full)), stepIndex: 0, actualFloor: null };
    }

    case 'BACK_TO_STEP':
      return { ...state, screen: 'step', actualFloor: null };

    default:
      return state;
  }
}
