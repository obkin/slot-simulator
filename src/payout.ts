import { Symbol } from './config/strips';
import { Payline, getAllPaylines } from './config/lines';
import { getPayout } from './config/paytable';

// Interface for a single line win
export interface LineWin {
  paylineId: number;
  paylineName: string;
  symbol: Symbol;
  symbolCount: number;
  payout: number;
  positions: number[][];
}

// Interface for total spin result
export interface SpinWinResult {
  totalWin: number;
  lineWins: LineWin[];
  hasWin: boolean;
}

// Function to evaluate a single payline for wins
export function evaluatePayline(grid: Symbol[][], payline: Payline): LineWin | null {
  const symbols: Symbol[] = [];
  const positions: number[][] = [];
  
  // Collect symbols along the payline
  for (let i = 0; i < payline.positions.length; i++) {
    const [reelIndex, rowIndex] = payline.positions[i];
    const symbol = grid[reelIndex][rowIndex];
    symbols.push(symbol);
    positions.push([reelIndex, rowIndex]);
  }
  
  // Find the first symbol (leftmost)
  const firstSymbol = symbols[0];
  let consecutiveCount = 0;
  
  // Count consecutive identical symbols from left to right
  for (let i = 0; i < symbols.length; i++) {
    if (symbols[i] === firstSymbol) {
      consecutiveCount++;
    } else {
      break; // Stop at first different symbol
    }
  }
  
  // Check if we have at least 3 consecutive symbols
  if (consecutiveCount >= 3) {
    const payout = getPayout(firstSymbol, consecutiveCount);
    
    if (payout > 0) {
      return {
        paylineId: payline.id,
        paylineName: payline.name,
        symbol: firstSymbol,
        symbolCount: consecutiveCount,
        payout,
        positions: positions.slice(0, consecutiveCount)
      };
    }
  }
  
  return null;
}

// Function to evaluate all paylines for a spin
export function evaluateAllPaylines(grid: Symbol[][]): LineWin[] {
  const paylines = getAllPaylines();
  const wins: LineWin[] = [];
  
  for (const payline of paylines) {
    const win = evaluatePayline(grid, payline);
    if (win) {
      wins.push(win);
    }
  }
  
  return wins;
}

// Function to calculate total win for a spin
export function calculateTotalWin(lineWins: LineWin[]): number {
  return lineWins.reduce((total, win) => total + win.payout, 0);
}

// Function to evaluate a complete spin and return win results
export function evaluateSpin(grid: Symbol[][]): SpinWinResult {
  const lineWins = evaluateAllPaylines(grid);
  const totalWin = calculateTotalWin(lineWins);
  
  return {
    totalWin,
    lineWins,
    hasWin: totalWin > 0
  };
}

// Function to get detailed win information for display
export function getWinDetails(lineWins: LineWin[]): string {
  if (lineWins.length === 0) {
    return 'No wins on this spin.';
  }
  
  let details = `Wins found: ${lineWins.length}\n`;
  
  for (const win of lineWins) {
    details += `  ${win.paylineName}: ${win.symbolCount}x ${win.symbol} = ${win.payout} credits\n`;
  }
  
  return details;
}

// Function to check if a specific symbol combination is a winning one
export function isWinningCombination(symbol: Symbol, count: number): boolean {
  return getPayout(symbol, count) > 0;
}

// Function to get the highest possible win for a symbol
export function getHighestWinForSymbol(symbol: Symbol): number {
  const payouts = [3, 4, 5].map(count => getPayout(symbol, count));
  return Math.max(...payouts);
}
