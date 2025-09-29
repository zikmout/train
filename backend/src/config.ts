import "dotenv/config";

export const config = {
  port: parseInt(process.env.PORT || "4000", 10),
  dbUrl: process.env.DATABASE_URL!,
  redisUrl: process.env.REDIS_URL!,
  adminApiKey: process.env.ADMIN_API_KEY || "dev-secret-key",
};
