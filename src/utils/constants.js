// Algorithm sample data
export const ACTIVITY_SELECTION_SAMPLES = {
  basic: '[(1,4),(3,5),(0,6),(5,7),(3,9),(5,9),(6,10),(8,11),(8,12),(2,14),(12,16)]',
  simple: '[(1,3),(2,4),(3,5),(4,6)]',
  complex: '[(0,2),(1,3),(2,4),(1,4),(3,5),(4,6),(5,7),(6,8),(7,9),(8,10)]',
  overlapping: '[(1,5),(2,3),(4,7),(6,8),(7,9)]'
};

export const OPTIMAL_MERGE_SAMPLES = {
  basic: [30, 20, 10],
  extended: [3, 5, 9, 11, 16, 18, 20],
  simple: [5, 10, 15],
  complex: [2, 3, 4, 5, 6, 7, 8]
};

// Animation speeds
export const ANIMATION_SPEEDS = {
  SLOW: 2000,
  NORMAL: 1000,
  FAST: 500,
  VERY_FAST: 200
};

// Keyboard shortcuts
export const KEYBOARD_SHORTCUTS = {
  PLAY_PAUSE: ' ',
  STEP_FORWARD: 'ArrowRight',
  STEP_BACK: 'ArrowLeft',
  RESET: 'r'
};

// Color schemes
export const COLORS = {
  SELECTED: {
    bg: 'bg-emerald-500',
    border: 'border-emerald-600',
    text: 'text-emerald-600'
  },
  CURRENT: {
    bg: 'bg-blue-500',
    border: 'border-blue-600',
    text: 'text-blue-600'
  },
  REJECTED: {
    bg: 'bg-red-500',
    border: 'border-red-600',
    text: 'text-red-600'
  },
  PENDING: {
    bg: 'bg-gray-400',
    border: 'border-gray-400',
    text: 'text-gray-500'
  }
};
