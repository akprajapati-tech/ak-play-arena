// assets/js/auth.js - Authentication related functions

function registerUser(username, email, password, referral = '') {
  const users = getUsers();

  if (users[username]) {
    return { success: false, message: 'Username already taken!' };
  }

  const refCode = generateReferralCode();
  let bonus = 0;
  let referrer = null;

  // Referral bonus
  if (referral) {
    for (let u in users) {
      if (users[u].referralCode === referral.toUpperCase()) {
        referrer = users[u];
        referrer.wallet = (referrer.wallet || 0) + getSettings().referralBonus;
        referrer.referrals = (referrer.referrals || 0) + 1;
        bonus += getSettings().referralBonus;
        break;
      }
    }
  }

  users[username] = {
    username,
    email,
    password, // WARNING: In real app → hash this!
    referralCode: refCode,
    wallet: 20 + bonus,
    playBonus: 0,
    referrals: 0,
    lastBonusClaim: 0,
    joined: Date.now(),
    banned: false,
    kycVerified: false
  };

  saveUsers(users);
  saveCurrentUser(users[username]);

  return { success: true, message: 'Registered!', referralCode: refCode, bonusApplied: !!referrer };
}

function loginUser(username, password) {
  const users = getUsers();
  const user = users[username];

  if (!user || user.password !== password) {
    return { success: false, message: 'Invalid credentials' };
  }

  if (user.banned) {
    return { success: false, message: 'Account is banned. Contact support.' };
  }

  saveCurrentUser(user);
  return { success: true, message: 'Logged in!' };
}

// Export for use in HTML scripts
window.auth = { registerUser, loginUser };