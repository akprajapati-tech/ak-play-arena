// assets/js/referral.js

function getReferralLink(code) {
  return `\( {window.location.origin}/register.html?ref= \){code}`;
}

function processReferral(referralCode) {
  // Usually called during registration – already handled in auth.js
  // This is extra helper if needed elsewhere
  return true;
}

window.referral = { getReferralLink, processReferral };