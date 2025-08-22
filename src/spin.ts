import { Symbol, getRandomSymbolFromReel, REEL_STRIPS } from './config/strips';

// Interface for a single spin result
export interface SpinResult {
  grid: Symbol[][]; // [reel][row] - 5x3 grid
  timestamp: number;
}

// Interface for a single reel result
export interface ReelResult {
  symbols: Symbol[];
  reelIndex: number;
}

// Function to generate a random symbol for a specific reel and row
export function generateRandomSymbol(reelIndex: number): Symbol {
  return getRandomSymbolFromReel(reelIndex);
}

// Function to generate a complete 5x3 grid for one spin
export function generateSpin(): SpinResult {
  const grid: Symbol[][] = [];
  
  // Generate 5 reels
  for (let reelIndex = 0; reelIndex < 5; reelIndex++) {
    const reel = REEL_STRIPS[reelIndex];
    const reelLength = reel.symbols.length;
    
    // Generate ONE random stop position for this reel
    const stopPosition = Math.floor(Math.random() * reelLength);
    
    const reelSymbols: Symbol[] = [];
    
    // Take 3 consecutive symbols starting from the stop position
    for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
      const symbolIndex = (stopPosition + rowIndex) % reelLength;
      reelSymbols.push(reel.symbols[symbolIndex]);
    }
    
    grid.push(reelSymbols);
  }
  
  return {
    grid,
    timestamp: Date.now()
  };
}

// Function to get a specific symbol from the grid
export function getSymbolAtPosition(grid: Symbol[][], reelIndex: number, rowIndex: number): Symbol | null {
  if (reelIndex < 0 || reelIndex >= 5 || rowIndex < 0 || rowIndex >= 3) {
    return null;
  }
  return grid[reelIndex][rowIndex];
}

// Function to display the grid in a readable format
export function displayGrid(grid: Symbol[][]): string {
  let display = 'Spin Result:\n';
  display += '┌─────┬─────┬─────┬─────┬─────┐\n';
  
  for (let row = 0; row < 3; row++) {
    display += '│';
    for (let reel = 0; reel < 5; reel++) {
      const symbol = grid[reel][row];
      display += ` ${symbol.padEnd(3)} │`;
    }
    display += '\n';
    if (row < 2) {
      display += '├─────┼─────┼─────┼─────┼─────┤\n';
    }
  }
  
  display += '└─────┴─────┴─────┴─────┴─────┘\n';
  return display;
}

// Function to validate if a grid is properly formatted
export function validateGrid(grid: Symbol[][]): boolean {
  if (!Array.isArray(grid) || grid.length !== 5) {
    return false;
  }
  
  for (const reel of grid) {
    if (!Array.isArray(reel) || reel.length !== 3) {
      return false;
    }
    
    for (const symbol of reel) {
      if (typeof symbol !== 'string') {
        return false;
      }
    }
  }
  
  return true;
}
