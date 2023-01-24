/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path')

/** @type {import('next').NextConfig} */

// Remove this if you're not using Fullcalendar features

module.exports = {
    trailingSlash: true,
    reactStrictMode: false,
    env: {
        API_BASE_URL: process.env.API_BASE_URL,
        CACHE_TIMEOUT: process.env.CACHE_TIMEOUT
    },
    transpilePackages: [
        '@fullcalendar/common',
        '@fullcalendar/core',
        '@fullcalendar/react',
        '@fullcalendar/daygrid',
        '@fullcalendar/list',
        '@fullcalendar/timegrid'
    ],
    experimental: {
        esmExternals: false
    },
    webpack: config => {
        config.resolve.alias = {
            ...config.resolve.alias,
            apexcharts: path.resolve(__dirname, './node_modules/apexcharts-clevision')
        }

        return config
    }
}
