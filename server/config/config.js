const config = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "sunesh_portfolio_secret_2026_xyz",
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/Portfolio"
};

export default config;