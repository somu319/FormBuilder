export const databaseConfig = {
  postgres: {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: Number(process.env.POSTGRES_PORT || 5432),
    database: process.env.POSTGRES_DB || 'formbuilder',
    user: process.env.POSTGRES_USER || 'formbuilder',
    password: process.env.POSTGRES_PASSWORD || 'formbuilder',
  },
  mongo: {
    uri: process.env.MONGO_URI || 'mongodb://localhost:27017/formbuilder',
    database: process.env.MONGO_DB || 'formbuilder',
  },
};
