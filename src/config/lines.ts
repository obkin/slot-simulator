// Payline configuration for 5x3 slot machine
export interface Payline {
  id: number;
  name: string;
  positions: number[][]; // [reel][row] positions (0-based)
}

// Define paylines (left to right, minimum 3 symbols)
export const PAYLINES: Payline[] = [
  {
    id: 1,
    name: 'Line 1 - Straight',
    positions: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1]] // Middle row
  },
  {
    id: 2,
    name: 'Line 2 - Top',
    positions: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]] // Top row
  },
  {
    id: 3,
    name: 'Line 3 - Bottom',
    positions: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2]] // Bottom row
  },
  {
    id: 4,
    name: 'Line 4 - V Shape',
    positions: [[0, 0], [1, 1], [2, 1], [3, 1], [4, 0]]
  },
  {
    id: 5,
    name: 'Line 5 - Inverted V',
    positions: [[0, 2], [1, 1], [2, 1], [3, 1], [4, 2]]
  },
  {
    id: 6,
    name: 'Line 6 - Zigzag 1',
    positions: [[0, 0], [1, 1], [2, 0], [3, 1], [4, 0]]
  },
  {
    id: 7,
    name: 'Line 7 - Zigzag 2',
    positions: [[0, 2], [1, 1], [2, 2], [3, 1], [4, 2]]
  },
  {
    id: 8,
    name: 'Line 8 - Diagonal Up',
    positions: [[0, 2], [1, 1], [2, 0], [3, 1], [4, 2]]
  },
  {
    id: 9,
    name: 'Line 9 - Diagonal Down',
    positions: [[0, 0], [1, 1], [2, 2], [3, 1], [4, 0]]
  },
  {
    id: 10,
    name: 'Line 10 - Cross Pattern',
    positions: [[0, 0], [1, 2], [2, 1], [3, 0], [4, 2]]
  }
];

// Function to get all paylines
export function getAllPaylines(): Payline[] {
  return PAYLINES;
}

// Function to get a specific payline by ID
export function getPaylineById(id: number): Payline | undefined {
  return PAYLINES.find(line => line.id === id);
}

// Function to get the number of paylines
export function getPaylineCount(): number {
  return PAYLINES.length;
}
