
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import expenseRoutes from "./routes/expenseRoutes.js";

// Access environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
connectDB();

// Routes
app.use("/expenses", expenseRoutes);

// Server
// const PORT = process.env.PORT || 9000;

// app.listen(PORT, () => {
//     console.log(`Server is listening on port ${PORT}`);
// });

app.listen(9000, () => {
    console.log("Server is listening on port ");
});