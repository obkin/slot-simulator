import { Symbol } from './strips';

// Paytable configuration for symbol combinations
export interface PaytableEntry {
  symbol: Symbol;
  payouts: {
    [key: number]: number; // number of symbols -> payout multiplier
  };
}

// Define paytable with payouts for 3, 4, and 5 symbols
// Adjusted for target RTP of 90-98%
export const PAYTABLE: PaytableEntry[] = [
  {
    symbol: 'WILD',
    payouts: {
      3: 150,  // 3 WILDs = 150x bet
      4: 750,  // 4 WILDs = 750x bet
      5: 1500  // 5 WILDs = 1500x bet
    }
  },
  {
    symbol: 'SCATTER',
    payouts: {
      3: 40,   // 3 SCATTERs = 40x bet
      4: 150,  // 4 SCATTERs = 150x bet
      5: 750   // 5 SCATTERs = 750x bet
    }
  },
  {
    symbol: 'HIGH1',
    payouts: {
      3: 30,   // 3 HIGH1s = 30x bet
      4: 150,  // 4 HIGH1s = 150x bet
      5: 400   // 5 HIGH1s = 400x bet
    }
  },
  {
    symbol: 'HIGH2',
    payouts: {
      3: 25,   // 3 HIGH2s = 25x bet
      4: 125,  // 4 HIGH2s = 125x bet
      5: 350   // 5 HIGH2s = 350x bet
    }
  },
  {
    symbol: 'HIGH3',
    payouts: {
      3: 20,   // 3 HIGH3s = 20x bet
      4: 100,  // 4 HIGH3s = 100x bet
      5: 300   // 5 HIGH3s = 300x bet
    }
  },
  {
    symbol: 'LOW1',
    payouts: {
      3: 15,   // 3 LOW1s = 15x bet
      4: 75,   // 4 LOW1s = 75x bet
      5: 200   // 5 LOW1s = 200x bet
    }
  },
  {
    symbol: 'LOW2',
    payouts: {
      3: 12,   // 3 LOW2s = 12x bet
      4: 60,   // 4 LOW2s = 60x bet
      5: 150   // 5 LOW2s = 150x bet
    }
  },
  {
    symbol: 'LOW3',
    payouts: {
      3: 10,   // 3 LOW3s = 10x bet
      4: 50,   // 4 LOW3s = 50x bet
      5: 125   // 5 LOW3s = 125x bet
    }
  }
];

// Function to get payout for a specific symbol and number of symbols
export function getPayout(symbol: Symbol, symbolCount: number): number {
  const entry = PAYTABLE.find(item => item.symbol === symbol);
  if (!entry || symbolCount < 3) {
    return 0;
  }
  return entry.payouts[symbolCount] || 0;
}

// Function to get all payouts for a specific symbol
export function getSymbolPayouts(symbol: Symbol): { [key: number]: number } | undefined {
  const entry = PAYTABLE.find(item => item.symbol === symbol);
  return entry?.payouts;
}

// Function to get the highest possible payout
export function getMaxPayout(): number {
  return Math.max(...PAYTABLE.map(entry => Math.max(...Object.values(entry.payouts))));
}
