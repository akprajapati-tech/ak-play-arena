// assets/js/match.js - Match result processing

function submitMatchResult(matchId, winnerUsername, screenshotBase64 = '') {
  const user = getCurrentUser();
  if (!user) return { success: false, message: 'Not logged in' };

  // In real app → send to server for verification
  // Here: simulate pending state

  const pending = {
    matchId,
    winner: winnerUsername,
    submittedBy: user.username,
    screenshot: screenshotBase64,
    timestamp: Date.now(),
    status: 'pending'
  };

  let pendings = JSON.parse(localStorage.getItem('ak_pending_matches') || '[]');
  pendings.push(pending);
  localStorage.setItem('ak_pending_matches', JSON.stringify(pendings));

  return { success: true, message: 'Result submitted – awaiting admin approval' };
}

function approveMatchResult(match) {
  // Called from admin panel
  const users = getUsers();
  const winner = users[match.winner];
  const entryFee = match.entryFee || 100; // should come from match data

  if (winner) {
    const payout = calculatePayout(entryFee);
    winner.wallet += payout.winner;
    saveUsers(users);
    return true;
  }
  return false;
}

window.match = { submitMatchResult, approveMatchResult };