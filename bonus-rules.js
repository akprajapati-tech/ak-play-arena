// config/bonus-rules.js

const BONUS_RULES = {
  daily: {
    minAmount: 1,
    maxAmount: 5,
    cooldownHours: 24,
    type: "play_credit_only",      // cannot withdraw directly
    eligibleAfter: "first_login",   // or "first_paid_match"
    maxDailyClaims: 1,
    usage: {
      canUseForEntry: true,
      priority: "first"             // use bonus before real wallet
    }
  },
  referral: {
    newUserBonus: 10,
    referrerBonus: 10,
    minPlayRequirement: 1,          // referred user must play 1 paid match
    antiFraud: {
      blockSameDevice: true,
      blockSameUPI: true,
      maxReferralsPerDay: 20
    }
  },
  welcome: {
    amount: 20,
    type: "play_credit",
    givenOn: "registration"
  }
};

function getDailyBonusAmount() {
  // Random between min-max
  return Math.floor(Math.random() * (BONUS_RULES.daily.maxAmount - BONUS_RULES.daily.minAmount + 1)) 
    + BONUS_RULES.daily.minAmount;
}