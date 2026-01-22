// config/game-rules.js
// Centralized rules for games (used in match validation, UI display, admin panel)

const GAME_RULES = {
  ludo: {
    name: "Ludo King / Ludo Club",
    description: "Classic 4-player dice board game. 1v1 cash mode.",
    minEntryFee: 10,
    maxEntryFee: 1000,
    players: 2,           // current mode: 1v1
    winCondition: "First player to get all tokens home",
    proofRequired: true,  // screenshot mandatory for result submission
    timeLimitMinutes: 30,
    allowedApps: ["Ludo King", "Ludo Club", "Ludo Supreme"],
    cheatingDetection: [
      "Same device/multi-account usage prohibited",
      "Screen sharing / remote control not allowed",
      "Fake screenshots result in permanent ban"
    ]
  },
  // Add more games later
  carrom: {
    name: "Carrom",
    description: "Coming soon",
    minEntryFee: 50,
    maxEntryFee: 500,
    players: 2,
    proofRequired: true
  }
};

function getGameRules(gameKey) {
  return GAME_RULES[gameKey] || null;
}

// Example usage in match.html or games.html:
// const rules = getGameRules('ludo');
// if (rules) console.log(rules.winCondition);