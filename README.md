# 🎰 Slot Simulator

A simple 5×3 slot machine simulator with line-based payouts, implemented in pure TypeScript.

## Features

- **5×3 Slot Grid**: 5 reels with 3 rows each
- **10 Paylines**: Various winning line patterns (straight, V-shape, zigzag, etc.)
- **8 Symbols**: WILD, SCATTER, HIGH1-3, LOW1-3 with different payout values
- **Line-based Payouts**: Left-to-right evaluation with minimum 3 identical symbols
- **Statistics**: RTP calculation and hit frequency analysis
- **100,000 Spin Simulation**: Comprehensive statistical analysis

## Project Structure

```
src/
├── config/
│   ├── strips.ts      # Reel strips configuration
│   ├── lines.ts       # Payline definitions
│   └── paytable.ts    # Symbol payout values
├── spin.ts            # Spin generation logic
├── payout.ts          # Win calculation and evaluation
├── simulator.ts       # Main simulation engine
└── index.ts           # Entry point
```

## Symbol Payouts

| Symbol | 3 Symbols | 4 Symbols | 5 Symbols |
|--------|-----------|-----------|-----------|
| WILD   | 150x      | 750x      | 1500x     |
| SCATTER| 40x       | 150x      | 750x      |
| HIGH1  | 30x       | 150x      | 400x      |
| HIGH2  | 25x       | 125x      | 350x      |
| HIGH3  | 20x       | 100x      | 300x      |
| LOW1   | 15x       | 75x       | 200x      |
| LOW2   | 12x       | 60x       | 150x      |
| LOW3   | 10x       | 50x       | 125x      |

## Paylines

The simulator includes 10 different paylines:
1. **Line 1**: Straight middle row
2. **Line 2**: Straight top row
3. **Line 3**: Straight bottom row
4. **Line 4**: V-shape pattern
5. **Line 5**: Inverted V-shape
6. **Line 6**: Zigzag pattern 1
7. **Line 7**: Zigzag pattern 2
8. **Line 8**: Diagonal up
9. **Line 9**: Diagonal down
10. **Line 10**: W-shape pattern

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd slot-simulator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Build the project**:
   ```bash
   npm run build
   ```

## Usage

### Run the Full Simulation (100,000 spins)
```bash
npm start
```

### Development Mode (with ts-node)
```bash
npm run dev
```

### Build Only
```bash
npm run build
```

## Expected Results

- **RTP (Return to Player)**: 90% - 98%
- **Hit Frequency**: 15% - 35%
- **Simulation Time**: ~5-15 seconds (depending on hardware)

## Configuration

You can modify the following in the configuration files:

- **Reel Strips** (`src/config/strips.ts`): Change symbol distribution on reels
- **Paylines** (`src/config/lines.ts`): Modify winning line patterns
- **Paytable** (`src/config/paytable.ts`): Adjust symbol payout values
- **Simulation** (`src/simulator.ts`): Change number of spins, bet per line

## Extending the Project

The code is designed to be easily extensible for future features:

### Adding New Symbols
1. Update the `Symbol` type in `strips.ts`
2. Add symbol to `SYMBOLS` array
3. Add payout values in `paytable.ts`
4. Update reel strips if needed

### Adding New Paylines
1. Add new payline definition in `lines.ts`
2. The evaluation logic automatically handles new paylines

### Adding Features
- **Free Spins**: Extend `simulator.ts` with free spin logic
- **Multipliers**: Modify payout calculations in `payout.ts`
- **Bonus Games**: Add new evaluation functions
- **Progressive Jackpots**: Extend statistics tracking

## Technical Details

- **Language**: Pure TypeScript (ES2020)
- **Module System**: CommonJS
- **Build Tool**: TypeScript Compiler (tsc)
- **Runtime**: Node.js
- **No External Dependencies**: Pure TypeScript implementation

## Performance

- **100,000 spins**: Typically completes in 5-15 seconds
- **Memory Usage**: Minimal, efficient symbol generation
- **CPU Usage**: Single-threaded, optimized loops

## Troubleshooting

### Common Issues

1. **TypeScript compilation errors**: Ensure all dependencies are installed
2. **Performance issues**: Reduce simulation size for testing
3. **Memory issues**: The simulator is memory-efficient, but very large simulations may need optimization

### Debug Mode

For debugging, you can run a smaller simulation:
```typescript
import { runQuickTest } from './simulator';
const stats = runQuickTest(1000); // 1,000 spins
```

## License

ISC License

## Contributing

Feel free to submit issues and enhancement requests!
