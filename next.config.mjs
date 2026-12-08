/** @type {import('next').NextConfig} */
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig = {};

// Make sure adding Sentry options is the last code to run before exporting
export default withSentryConfig(nextConfig, {
    org: "",
    project: "",

    // An auth token is required for uploading source maps.
    authToken: process.env.SENTRY_AUTH_TOKEN,

    // Skip Sentry source map generation and upload during builds.
    sourcemaps: {
        disable: true,
    },

    silent: false, // Can be used to suppress logs

    hideSourceMaps: true,

    disableLogger: true,
});
