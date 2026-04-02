const express = require("express");
const app = express();

const connectDB = require("./config/db");
const postRoutes = require("./routes/postRoutes");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

connectDB();

app.use("/", postRoutes);

app.listen(3000, () => {
    console.log("http://localhost:3000");
});
