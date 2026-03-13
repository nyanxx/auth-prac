export class PayloadError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "PayloadError"
    }
}

export class TokenError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "TokenError"
    }
}

export class ValidationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ValidationError";
    }
}

export class AuthError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AuthError";
    }
}

export class ServiceError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ServiceError";
    }
}