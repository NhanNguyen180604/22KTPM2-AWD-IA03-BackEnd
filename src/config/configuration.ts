export default () => ({
    port: parseInt(process.env.PORT!) || 8001,
    database: {
        // host: process.env.POSTGRES_HOST,
        // port: parseInt(process.env.POSTGRES_PORT!) || 5432,
        // username: process.env.POSTGRES_USERNAME,
        // password: process.env.POSTGRES_PASSWORD,
        // db: process.env.POSTGRES_DB,
        url: process.env.POSTGRES_URL,
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        expires_in: process.env.EXPIRES_IN,
    }
})