export const getAnalytics = (req, res) => {
  try {
    const data = {
      winRate: 64.2,
      profitFactor: 1.8,
      avgReturn: 0.45,
      maxDrawdown: -12.3,
      totalTrades: 320,
      winningTrades: 205,
      losingTrades: 115,
      longestWinStreak: 8,
      longestLossStreak: 4,
      sharpeRatio: 1.6,

      plBreakdown: {
        currency: 145000,
        percentage: 14.5
      },

     plCurve: [
  { trade: 1, equity: 100000 },
  { trade: 2, equity: 101200 },
  { trade: 3, equity: 99500 },
  { trade: 4, equity: 102000 },
  { trade: 5, equity: 98000 },
  { trade: 6, equity: 103500 },
  { trade: 7, equity: 100800 },
  { trade: 8, equity: 105000 },
  { trade: 9, equity: 102300 },
  { trade: 10, equity: 107000 }
],


      recentTrades: [
        { id: 1, type: "BUY", result: "WIN", return: 1.2, profit: 1200 },
        { id: 2, type: "SELL", result: "LOSS", return: -0.5, profit: -500 },
        { id: 3, type: "BUY", result: "WIN", return: 0.9, profit: 900 }
      ]
    };

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch analytics",
      error: error.message
    });
  }
};
