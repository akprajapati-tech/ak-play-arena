// assets/js/leaderboard.js

// Demo – in real app: calculate from match history
function getFakeLeaderboard(period = 'daily') {
  return [
    { rank: 1, username: "KingLudo42", wins: 18, earnings: 14500 },
    { rank: 2, username: "ProGamerX", wins: 15, earnings: 9200 },
    { rank: 3, username: "DiceMaster", wins: 13, earnings: 7800 },
    { rank: 4, username: "user123", wins: 11, earnings: 4500 },
    { rank: 5, username: "NeonQueen", wins: 10, earnings: 3800 }
  ];
}

window.leaderboard = { getFakeLeaderboard };