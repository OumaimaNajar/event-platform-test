const { Pool } = require("pg")

const pool = new Pool({
 connectionString: "postgresql://neondb_owner:npg_2RGhDye6wrBN@ep-shy-star-an9hrxi1-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
 ssl: {
   rejectUnauthorized: false
 }
})

module.exports = pool