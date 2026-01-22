// assets/js/app.js - Global helpers, storage, utils

const STORAGE_KEY = 'ak_play_arena_user';
const USERS_KEY   = 'ak_play_arena_users';
const SETTINGS_KEY = 'ak_platform_settings';

function getCurrentUser() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
}

function saveCurrentUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function getUsers() {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : {};
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSettings() {
  const data = localStorage.getItem(SETTINGS_KEY);
  return data ? JSON.parse(data) : {
    platformCommission: 15,
    winnerShare: 75,
    dailyMin: 1,
    dailyMax: 5,
    referralBonus: 10
  };
}

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 0 });
}

function generateReferralCode() {
  return 'AK' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

function isLoggedIn() {
  return !!getCurrentUser();
}

function redirectIfNotLoggedIn() {
  const path = window.location.pathname;
  if (!isLoggedIn() && 
      !path.includes('index.html') && 
      !path.includes('login.html') && 
      !path.includes('register.html')) {
    window.location.href = 'login.html';
  }
}

function canClaimDailyBonus() {
  const user = getCurrentUser();
  if (!user) return false;
  const last = user.lastBonusClaim || 0;
  return Date.now() - last > 24 * 60 * 60 * 1000;
}

function calculatePayout(entryFee) {
  const settings = getSettings();
  const pool = entryFee * 2;
  const winner = Math.round(pool * (settings.winnerShare / 100));
  const platform = Math.round(pool * (settings.platformCommission / 100));
  const loser = pool - winner - platform;

  return { pool, winner, loser, platform };
}

// Auto-run protection on protected pages
redirectIfNotLoggedIn();

console.log("AK Play Arena Core Loaded");