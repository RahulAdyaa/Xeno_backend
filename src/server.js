import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
import shopifyRoutes from "./routes/shopify.js";
import analyticsRoutes from "./routes/analytics.js";

app.use("/shopify", shopifyRoutes);
app.use("/analytics", analyticsRoutes);

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
