import { generateSpin } from './spin';
import { evaluateSpin, SpinWinResult } from './payout';
import { getPaylineCount } from './config/lines';

// Interface for simulation statistics
export interface SimulationStats {
  totalSpins: number;
  totalBet: number;
  totalWin: number;
  rtp: number;
  hitFrequency: number;
  winningSpins: number;
  averageWinPerSpin: number;
  maxWin: number;
  minWin: number;
  totalWinningLines: number;
}

// Interface for a single simulation result
export interface SimulationResult {
  spinNumber: number;
  grid: string[][];
  winResult: SpinWinResult;
  bet: number;
}

// Configuration for simulation
export interface SimulationConfig {
  numberOfSpins: number;
  betPerLine: number;
  showProgress: boolean;
  showIndividualSpins: boolean;
}

// Default simulation configuration
export const DEFAULT_SIMULATION_CONFIG: SimulationConfig = {
  numberOfSpins: 100000,
  betPerLine: 1,
  showProgress: true,
  showIndividualSpins: false
};

// Function to run a single spin simulation
export function runSingleSpin(betPerLine: number): SimulationResult {
  const spin = generateSpin();
  const winResult = evaluateSpin(spin.grid);
  const totalBet = betPerLine * getPaylineCount();
  
  return {
    spinNumber: 0, // Will be set by the main simulation
    grid: spin.grid,
    winResult,
    bet: totalBet
  };
}

// Function to run the complete simulation
export function runSimulation(config: SimulationConfig = DEFAULT_SIMULATION_CONFIG): SimulationStats {
  const { numberOfSpins, betPerLine, showProgress, showIndividualSpins } = config;
  const paylineCount = getPaylineCount();
  const betPerSpin = betPerLine * paylineCount;
  
  let totalBet = 0;
  let totalWin = 0;
  let winningSpins = 0;
  let totalWinningLines = 0;
  let maxWin = 0;
  let minWin = 0;
  
  console.log(`Starting simulation of ${numberOfSpins.toLocaleString()} spins...`);
  console.log(`Bet per line: ${betPerLine} credit(s)`);
  console.log(`Total bet per spin: ${betPerSpin} credits`);
  console.log(`Number of paylines: ${paylineCount}`);
  console.log('─'.repeat(50));
  
  const startTime = Date.now();
  
  for (let i = 0; i < numberOfSpins; i++) {
    const spin = generateSpin();
    const winResult = evaluateSpin(spin.grid);
    
    totalBet += betPerSpin;
    totalWin += winResult.totalWin;
    
    if (winResult.hasWin) {
      winningSpins++;
      totalWinningLines += winResult.lineWins.length;
      
      if (winResult.totalWin > maxWin) {
        maxWin = winResult.totalWin;
      }
      
      if (minWin === 0 || winResult.totalWin < minWin) {
        minWin = winResult.totalWin;
      }
    }
    
    // Show progress every 10% of spins
    if (showProgress && (i + 1) % Math.floor(numberOfSpins / 10) === 0) {
      const progress = Math.round(((i + 1) / numberOfSpins) * 100);
      console.log(`Progress: ${progress}% (${(i + 1).toLocaleString()} spins)`);
    }
    
    // Show individual spin details if requested (only for first few spins)
    if (showIndividualSpins && i < 5) {
      console.log(`\nSpin ${i + 1}:`);
      console.log(`Grid: ${JSON.stringify(spin.grid)}`);
      console.log(`Win: ${winResult.totalWin} credits`);
      console.log(`Has win: ${winResult.hasWin}`);
    }
  }
  
  const endTime = Date.now();
  const simulationTime = (endTime - startTime) / 1000;
  
  // Calculate statistics
  const rtp = totalBet > 0 ? (totalWin / totalBet) * 100 : 0;
  const hitFrequency = numberOfSpins > 0 ? (winningSpins / numberOfSpins) * 100 : 0;
  const averageWinPerSpin = numberOfSpins > 0 ? totalWin / numberOfSpins : 0;
  
  const stats: SimulationStats = {
    totalSpins: numberOfSpins,
    totalBet,
    totalWin,
    rtp,
    hitFrequency,
    winningSpins,
    averageWinPerSpin,
    maxWin,
    minWin,
    totalWinningLines
  };
  
  console.log('\n─'.repeat(50));
  console.log('SIMULATION COMPLETE!');
  console.log(`Simulation time: ${simulationTime.toFixed(2)} seconds`);
  console.log('─'.repeat(50));
  
  return stats;
}

// Function to display simulation statistics in a formatted way
export function displaySimulationStats(stats: SimulationStats): void {
  console.log('\n📊 SIMULATION RESULTS 📊');
  console.log('─'.repeat(50));
  console.log(`Total Spins: ${stats.totalSpins.toLocaleString()}`);
  console.log(`Total Bet: ${stats.totalBet.toLocaleString()} credits`);
  console.log(`Total Win: ${stats.totalWin.toLocaleString()} credits`);
  console.log(`RTP: ${stats.rtp.toFixed(4)}%`);
  console.log(`Hit Frequency: ${stats.hitFrequency.toFixed(4)}%`);
  console.log(`Winning Spins: ${stats.winningSpins.toLocaleString()}`);
  console.log(`Total Winning Lines: ${stats.totalWinningLines.toLocaleString()}`);
  console.log(`Average Win per Spin: ${stats.averageWinPerSpin.toFixed(4)} credits`);
  console.log(`Maximum Win: ${stats.maxWin.toLocaleString()} credits`);
  console.log(`Minimum Win: ${stats.minWin.toLocaleString()} credits`);
  console.log('─'.repeat(50));
}

// Function to run a quick test simulation (smaller number of spins)
export function runQuickTest(numberOfSpins: number = 1000): SimulationStats {
  const config: SimulationConfig = {
    numberOfSpins,
    betPerLine: 1,
    showProgress: true,
    showIndividualSpins: true
  };
  
  return runSimulation(config);
}
