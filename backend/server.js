require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Mongo connected"));

app.use(require("./routes/userRoutes"));
app.use(require("./routes/itemRoutes"));
app.use(require("./routes/cartRoutes"));
app.use(require("./routes/orderRoutes"));

app.listen(process.env.PORT, () =>
  console.log("Server running")
);