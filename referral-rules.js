// config/referral-rules.js

const REFERRAL_RULES = {
  bonusAmount: 10,                    // ₹10 for both referrer & referred
  codeLength: 8,
  codePrefix: "AK",
  minFriendPlayRequirement: 1,        // friend must join at least 1 paid match
  maxReferralsPerUserPerDay: 50,      // anti-abuse limit
  antiFraud: {
    sameDeviceBlock: true,
    sameIPBlock: true,
    sameUPIBlock: true,
    selfReferral: "strictly_prohibited"
  },
  bonusType: "play_credit",           // or "withdrawable" in future
  creditedWhen: "after_friend_first_paid_match"
};

// Helper to generate referral code
function generateReferralCode() {
  const randomPart = Math.random().toString(36).substr(2, 6).toUpperCase();
  return REFERRAL_RULES.codePrefix + randomPart;
}