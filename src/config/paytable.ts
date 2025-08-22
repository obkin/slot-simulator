import { Symbol } from './strips';

// Paytable configuration for symbol combinations
export interface PaytableEntry {
  symbol: Symbol;
  payouts: {
    [key: number]: number; // number of symbols -> payout multiplier
  };
}

// Define paytable with payouts for 3, 4, and 5 symbols
export const PAYTABLE: PaytableEntry[] = [
  {
    symbol: 'WILD',
    payouts: {
      3: 100,  // 3 WILDs = 100x bet
      4: 500,  // 4 WILDs = 500x bet
      5: 1000  // 5 WILDs = 1000x bet
    }
  },
  {
    symbol: 'SCATTER',
    payouts: {
      3: 25,   // 3 SCATTERs = 25x bet
      4: 100,  // 4 SCATTERs = 100x bet
      5: 500   // 5 SCATTERs = 500x bet
    }
  },
  {
    symbol: 'HIGH1',
    payouts: {
      3: 20,   // 3 HIGH1s = 20x bet
      4: 100,  // 4 HIGH1s = 100x bet
      5: 250   // 5 HIGH1s = 250x bet
    }
  },
  {
    symbol: 'HIGH2',
    payouts: {
      3: 15,   // 3 HIGH2s = 15x bet
      4: 75,   // 4 HIGH2s = 75x bet
      5: 200   // 5 HIGH2s = 200x bet
    }
  },
  {
    symbol: 'HIGH3',
    payouts: {
      3: 10,   // 3 HIGH3s = 10x bet
      4: 50,   // 4 HIGH3s = 50x bet
      5: 150   // 5 HIGH3s = 150x bet
    }
  },
  {
    symbol: 'LOW1',
    payouts: {
      3: 8,    // 3 LOW1s = 8x bet
      4: 40,   // 4 LOW1s = 40x bet
      5: 100   // 5 LOW1s = 100x bet
    }
  },
  {
    symbol: 'LOW2',
    payouts: {
      3: 6,    // 3 LOW2s = 6x bet
      4: 30,   // 4 LOW2s = 30x bet
      5: 75    // 5 LOW2s = 75x bet
    }
  },
  {
    symbol: 'LOW3',
    payouts: {
      3: 4,    // 3 LOW3s = 4x bet
      4: 20,   // 4 LOW3s = 20x bet
      5: 50    // 5 LOW3s = 50x bet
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
