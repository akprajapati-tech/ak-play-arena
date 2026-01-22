// assets/js/wallet.js - Wallet related logic

function addToWallet(amount, type = 'deposit', description = '') {
  const user = getCurrentUser();
  if (!user) return false;

  user.wallet = (user.wallet || 0) + amount;

  // Optional: log transaction (future expansion)
  // addTransactionLog(user.username, type, amount, description);

  saveCurrentUser(user);
  return true;
}

function deductFromWallet(amount, type = 'match-fee', description = '') {
  const user = getCurrentUser();
  if (!user || (user.wallet || 0) < amount) return false;

  user.wallet -= amount;

  // addTransactionLog(user.username, type, -amount, description);

  saveCurrentUser(user);
  return true;
}

function usePlayBonus(amount) {
  const user = getCurrentUser();
  if (!user || (user.playBonus || 0) < amount) return 0;

  const used = Math.min(amount, user.playBonus);
  user.playBonus -= used;
  saveCurrentUser(user);
  return used;
}

// Demo transaction logger stub (expand later)
function addTransactionLog(username, type, amount, desc) {
  // In real app → save to array or backend
  console.log(`[TX] ${username} | ${type} | ${amount} | ${desc}`);
}

window.wallet = { addToWallet, deductFromWallet, usePlayBonus };