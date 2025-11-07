import express from "express";
import cors from "cors";
import Auth_router from './routes/auth.routes.js';
import "dotenv/config";
import passport from "./controllers/google_auth.controller.js";
import session from "express-session";
import cookieparser from "cookie-parser";
import { protectRoute } from "./middleware/auth.middleware.js";
import CV_router from "./routes/CV.routes.js";
import path from "path";

const app = express();
app.use(express.json());
app.use(session({ secret: "secret", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());
app.use(cookieparser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
// app.use((req, res, next) => {
//   res.setHeader(
//     "Content-Security-Policy",
//     "default-src 'self'; connect-src 'self' http://localhost:3000 ws://localhost:3000; script-src 'self';"
//   );
//   next();
// });
app.use('/api/auth', Auth_router);
app.use('/api/cv',protectRoute, CV_router);

const PORT = process.env.PORT || 3000;
const __dirname = path.resolve();


// Production setup
if(process.env.NODE_ENV === "production"){
  app.use(express.static(path.join(__dirname, "../frontend/dist/web-site/browser")));
  // Redirection pour les routes non API
  // Catch-all route to serve index.html for frontend routing '/*splat' stands for any path
  app.get('/*splat', (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/web-site/browser/index.html"))
  })
}


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
