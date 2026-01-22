// assets/js/games.js

const AVAILABLE_GAMES = [
  { key: 'ludo', name: 'Ludo King', min: 10, max: 1000, image: 'ludo.png' },
  // { key: 'carrom', name: 'Carrom', min: 50, max: 500, comingSoon: true }
];

function getAvailableGames() {
  const settings = getSettings();
  return AVAILABLE_GAMES.filter(g => 
    !g.comingSoon && g.min <= settings.maxEntryFee
  );
}

window.games = { getAvailableGames };