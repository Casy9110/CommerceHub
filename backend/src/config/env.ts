export const env = {

    appName: process.env.APP_NAME ?? "inventory-hub",

    nodeEnv: process.env.NODE_ENV ?? "development",

    port: Number(process.env.PORT) || 3000,

    databaseUrl: process.env.DATABASE_URL!,

    logLevel: process.env.LOG_LEVEL ?? "info"

}