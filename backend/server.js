const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

// DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/api", require("./routes/auth"));
app.use("/api", require("./routes/items"));

app.listen(process.env.PORT || 5000, () =>
  console.log("Server running")
);
