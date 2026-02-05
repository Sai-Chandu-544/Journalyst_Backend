
import express from "express";
import cors from "cors";
import analyticsRoutes from "./routes/analyticsRoutes.js";

const app = express();
app.use(cors());


app.use("/api", analyticsRoutes);



app.listen(5000, () => {
  console.log("Server running on port 5000");
});
