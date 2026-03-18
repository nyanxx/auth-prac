interface Config {
    port: number,
    nodeEnv: string
    secretKey: Buffer | undefined
    isDevEnv: boolean
    allowedOrigins: string[]
}

const SECRETKEY = process.env.SECRET_KEY_CUSTOM_JWT

const config: Config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || "development",
    secretKey: SECRETKEY ? Buffer.from((SECRETKEY), "utf-8") : undefined,
    isDevEnv: process.env.NODE_ENV === "development",
    allowedOrigins: [
        // "http://www.yoursite.com",
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
    ]
}

export default config