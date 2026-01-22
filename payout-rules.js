// config/payout-rules.js
// Core payout logic – used in match.js or match.html

const PAYOUT_RULES = {
  default: {
    totalPoolMultiplier: 2,         // entry × 2
    winnerShare: 0.75,
    loserShare: 0.10,               // consolation
    platformShare: 0.15,
    minEntryForPayout: 10
  },
  highStakeBonus: {                 // optional future tier
    entryThreshold: 500,
    winnerShare: 0.78,
    platformShare: 0.12
  }
};

function calculatePayout(entryFee, customRules = null) {
  const rules = customRules || PAYOUT_RULES.default;
  
  if (entryFee < rules.minEntryForPayout) {
    throw new Error(`Entry fee must be at least ₹${rules.minEntryForPayout}`);
  }

  const pool = entryFee * rules.totalPoolMultiplier;
  
  return {
    pool,
    winner: Math.round(pool * rules.winnerShare),
    loser: Math.round(pool * rules.loserShare),
    platform: Math.round(pool * rules.platformShare)
  };
}

// Example usage:
// const payout = calculatePayout(200);
// console.log(payout); 
// → { pool: 400, winner: 300, loser: 40, platform: 60 }