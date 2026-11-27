import "dotenv/config";
import cors from "cors";

// Temp url for origin: Remove for final url in env
const TEMP_URL = "http://localhost:8080";

const corsOptions = {
    origin: function (origin, callback) {
        const allowedOrigins = [process.env.ORIGIN | TEMP_URL];
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
    preflightContinue: true,
    maxAge: 86400,
};
export { cors, corsOptions };
