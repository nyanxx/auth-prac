const DOMAIN = `localhost`
const BACKEND_PORT = 3000;
const ROUTE = `auth`
const REGISER_ENDPOINT = `/register`
const LOGIN_ENDPOINT = `/login`
const ME_ENDPOINT = `/me`
const REFRESH_ENDPOINT = `/refresh`
const RESET_PWD_ENDPOINT = `/reset-password`
const BACKEND_URL = `http://${DOMAIN}:${BACKEND_PORT}/${ROUTE}`;

export {
    BACKEND_URL,
    REGISER_ENDPOINT,
    LOGIN_ENDPOINT,
    ME_ENDPOINT,
    REFRESH_ENDPOINT,
    RESET_PWD_ENDPOINT
};
