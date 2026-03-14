interface Config {
    port: number,
    nodeEnv: string
    secretKey: Buffer | undefined
    isDevEnv: boolean
}

const SECRETKEY = process.env.SECRET_KEY_CUSTOM_JWT

const config: Config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || "development",
    secretKey: SECRETKEY ? Buffer.from((SECRETKEY), "utf-8") : undefined,
    isDevEnv: process.env.NODE_ENV === "development"
}

export default config