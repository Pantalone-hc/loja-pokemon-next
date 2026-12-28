const path = require("path")

module.exports = ({ env }) => {
  const client = env("DATABASE_CLIENT", "sqlite")

  if (client === "postgres") {
    return {
      connection: {
        client: "postgres",
        connection: {
          connectionString: env("DATABASE_URL"),
          ssl: env.bool("DATABASE_SSL", false) && { rejectUnauthorized: false },
        },
        pool: { min: 0, max: 5 },
      },
    }
  }

  return {
    connection: {
      client: "sqlite",
      connection: {
        filename: path.join(__dirname, "..", env("DATABASE_FILENAME", ".tmp/data.db")),
      },
      useNullAsDefault: true,
    },
  }
}
