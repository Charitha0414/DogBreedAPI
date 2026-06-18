const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();
app.use(express.json());
const dogRoutes = require("./routes/dogRoutes");
app.use("/api/dogs", dogRoutes);

const dogApiRoutes = require("./routes/dogApiRoutes");
app.use("/api/dogapi", dogApiRoutes);

app.get("/", (req, res) => {
    res.send("Dog Breed Management API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
app.use("/api/upload", require("./routes/uploadRoutes"));