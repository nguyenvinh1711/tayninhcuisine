
import * as Sentry from "@sentry/nextjs";

Sentry.init({
    dsn: "https://86a88200f00bfb4ebcdb1d09f4edf84d@o1180112.ingest.us.sentry.io/4509406390386688",

    // Adds request headers and IP for users, for more info visit:
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
    sendDefaultPii: true,

    // ...

    // Note: if you want to override the automatic release value, do not set a
    // `release` value here - use the environment variable `SENTRY_RELEASE`, so
    // that it will also get attached to your source maps

    tracesSampleRate: 1.0,
});
