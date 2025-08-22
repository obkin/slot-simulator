// Symbol types for the slot machine
export type Symbol = 'WILD' | 'SCATTER' | 'HIGH1' | 'HIGH2' | 'HIGH3' | 'LOW1' | 'LOW2' | 'LOW3';

// Reel strip configuration
export interface ReelStrip {
  symbols: Symbol[];
  name: string;
}

// All available symbols
export const SYMBOLS: Symbol[] = ['WILD', 'SCATTER', 'HIGH1', 'HIGH2', 'HIGH3', 'LOW1', 'LOW2', 'LOW3'];

// Reel strips for a 5-reel slot machine
// Adjusted for better hit frequency and RTP
export const REEL_STRIPS: ReelStrip[] = [
  {
    name: 'Reel 1',
    symbols: [
      'HIGH1', 'HIGH2', 'LOW1', 'HIGH3', 'LOW2', 'HIGH1', 'LOW3', 'SCATTER', 'HIGH2', 'LOW1',
      'HIGH3', 'LOW2', 'HIGH1', 'LOW3', 'HIGH2', 'WILD', 'LOW1', 'HIGH1', 'LOW2', 'HIGH3'
    ]
  },
  {
    name: 'Reel 2',
    symbols: [
      'HIGH2', 'LOW1', 'HIGH3', 'LOW2', 'HIGH1', 'LOW3', 'HIGH2', 'LOW1', 'HIGH3', 'SCATTER',
      'LOW1', 'HIGH2', 'LOW2', 'HIGH3', 'LOW1', 'HIGH2', 'WILD', 'LOW2', 'HIGH3', 'LOW1'
    ]
  },
  {
    name: 'Reel 3',
    symbols: [
      'HIGH3', 'LOW1', 'HIGH2', 'LOW2', 'HIGH1', 'LOW3', 'HIGH2', 'LOW1', 'HIGH3', 'SCATTER',
      'LOW2', 'HIGH3', 'LOW1', 'HIGH2', 'LOW2', 'HIGH1', 'LOW3', 'WILD', 'LOW1', 'HIGH2'
    ]
  },
  {
    name: 'Reel 4',
    symbols: [
      'LOW1', 'HIGH2', 'HIGH3', 'LOW2', 'HIGH1', 'LOW3', 'HIGH2', 'LOW1', 'HIGH3', 'SCATTER',
      'HIGH3', 'LOW1', 'LOW2', 'HIGH2', 'LOW1', 'HIGH3', 'LOW2', 'WILD', 'LOW1', 'HIGH2'
    ]
  },
  {
    name: 'Reel 5',
    symbols: [
      'HIGH2', 'LOW1', 'HIGH3', 'LOW2', 'HIGH1', 'LOW3', 'HIGH2', 'LOW1', 'HIGH3', 'SCATTER',
      'LOW1', 'HIGH2', 'LOW2', 'HIGH3', 'LOW1', 'HIGH2', 'LOW2', 'LOW1', 'HIGH3', 'WILD'
    ]
  }
];

// Function to get a random symbol from a reel strip
export function getRandomSymbolFromReel(reelIndex: number): Symbol {
  const reel = REEL_STRIPS[reelIndex];
  const randomIndex = Math.floor(Math.random() * reel.symbols.length);
  return reel.symbols[randomIndex];
}

// Function to get all symbols from a specific reel
export function getReelSymbols(reelIndex: number): Symbol[] {
  return REEL_STRIPS[reelIndex].symbols;
}
