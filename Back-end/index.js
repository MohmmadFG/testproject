import express from "express";
import UserRouter from "./routers/userRoutes.js";
import SearchRouter from "./routers/SearchRoutes.js";
import ProductcRoutes from "./routers/ProductcRoutes.js";
import cors from "cors";
import passport from "./config/passport.js";
import cookieParser from "cookie-parser";
import ReportRoutes from "./routers/ReportRouter.js";
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());

app.use(passport.initialize());
app.use("/users", UserRouter);
app.use("/product", ProductcRoutes);
app.use("/product/search", SearchRouter);
app.use("/report", ReportRoutes);
app.listen(3000, () => {
  console.log("server run ...");
});
