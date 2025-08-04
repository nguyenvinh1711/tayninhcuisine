// this file is for better-auth
import { betterAuth } from 'better-auth';
// import Database from "better-sqlite3";


export const auth = betterAuth({
    // database: new Database("./sqlite.db"),
    emailAndPassword: {
        enabled: true,
        // autoSignIn: false, //defaults to true
        async sendResetPassword(data, request) {
            console.log("data", data)
            console.log("request", request)
            // Send an email to the user with a link to reset their password
        },
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!
        }
    },

    /** if no database is provided, the user data will be stored in memory.
     * Make sure to provide a database to persist user data **/
});