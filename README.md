# 🎰 Slot Simulator

A simple 5×3 slot machine simulator with line-based payouts, implemented in pure TypeScript.

## Features

- **5×3 Slot Grid**: 5 reels with 3 rows each.
- **10 Paylines**: Straight, diagonal, V-shape, and zigzag patterns.
- **8 Symbols**:  
  - **WILD** – substitutes for all except SCATTER.  
  - **SCATTER** – pays anywhere on the grid.  
  - **HIGH1–3** – high-paying symbols.  
  - **LOW1–3** – low-paying symbols.
- **Line-based Payouts**: Left-to-right evaluation, minimum 3 identical symbols.  
- **Scatter Payouts**: Paid regardless of paylines.  
- **Statistics Engine**: RTP (Return to Player), hit frequency, and symbol distribution.  
- **100,000 Spin Simulation**: Run large samples for reliable results.
- **Stop model:** one stop per reel; visible window = (stop + 0..2) % stripLength (one-stop-per-reel).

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
10. **Line 10**: Cross pattern

## Installation & Run

```bash
npm install
npm run build
npm run start
```

## Expected Results

- **RTP (Return to Player)**: 90 - 98%
- **Hit Frequency**: 15% - 35%
