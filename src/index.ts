import { runSimulation, displaySimulationStats } from './simulator';
import { generateSpin, displayGrid } from './spin';
import { evaluateSpin, getWinDetails } from './payout';
import { getAllPaylines, getPaylineCount } from './config/lines';
import { SYMBOLS } from './config/strips';

// Main function to run the slot simulator
async function main() {
  console.log('🎰 SLOT SIMULATOR 🎰');
  console.log('─'.repeat(50));
  
  // Display configuration information
  console.log('Configuration:');
  console.log(`  Reels: 5`);
  console.log(`  Rows: 3`);
  console.log(`  Paylines: ${getPaylineCount()}`);
  console.log(`  Symbols: ${SYMBOLS.join(', ')}`);
  console.log('─'.repeat(50));
  
  // Show a sample spin first
  console.log('\n🎲 Sample Spin:');
  const sampleSpin = generateSpin();
  console.log(displayGrid(sampleSpin.grid));
  
  const sampleWinResult = evaluateSpin(sampleSpin.grid);
  console.log(`Sample spin result: ${sampleWinResult.totalWin} credits`);
  if (sampleWinResult.hasWin) {
    console.log(getWinDetails(sampleWinResult.lineWins));
  }
  
  console.log('\n─'.repeat(50));
  
  // Run the main simulation
  try {
    const stats = runSimulation({
      numberOfSpins: 10000, // Changed from 100000 for quick testing
      betPerLine: 1,
      showProgress: true,
      showIndividualSpins: false
    });
    
    // Display final results
    displaySimulationStats(stats);
    
    // Additional analysis
    console.log('\n📈 ADDITIONAL ANALYSIS 📈');
    console.log('─'.repeat(50));
    console.log(`Expected RTP range: 90% - 98%`);
    console.log(`Expected Hit Frequency: 15% - 35%`);
    console.log(`Simulation RTP: ${stats.rtp.toFixed(4)}%`);
    console.log(`Simulation Hit Frequency: ${stats.hitFrequency.toFixed(4)}%`);
    
    if (stats.rtp >= 90 && stats.rtp <= 98) {
      console.log('✅ RTP is within expected range');
    } else {
      console.log('⚠️  RTP is outside expected range');
    }
    
    if (stats.hitFrequency >= 15 && stats.hitFrequency <= 35) {
      console.log('✅ Hit Frequency is within expected range');
    } else {
      console.log('⚠️  Hit Frequency is outside expected range');
    }
    
  } catch (error) {
    console.error('❌ Error during simulation:', error);
    process.exit(1);
  }
}

// Handle process termination gracefully
process.on('SIGINT', () => {
  console.log('\n\n⚠️  Simulation interrupted by user');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\n⚠️  Simulation terminated');
  process.exit(0);
});

// Run the main function
if (require.main === module) {
  main().catch((error) => {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  });
}

export { main };
