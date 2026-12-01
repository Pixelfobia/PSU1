// api.js
const axios = require('axios');

const URL_BASE = 'https://mock.apidog.com/m1/1422119-1435716-1542073';
// https://mock.apidog.com/m1/1422119-1435716-default

const api = axios.create({
    baseURL: URL_BASE,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

module.exports = { api, URL_BASE };