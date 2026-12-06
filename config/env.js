const dotenv = require('dotenv');
const path = require('path');

dotenv.config({
    path: path.resolve(process.cwd(), '.env'),
});

const environment = process.env.ENV || 'qa';

dotenv.config({
    path: path.resolve(
        process.cwd(),
        'config',
        'environments',
        `.env.${environment}`
    ),
    override: true,
});

const env = {
    environment,
    baseURL: process.env.BASE_URL,
};

module.exports = env;