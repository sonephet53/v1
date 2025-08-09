const express = require('express');
const cors = require("cors");
const morgan = require("morgan");
const { readdirSync } = require('fs');
const app = express();
const db = require("./Config/db");

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use(morgan("dev"));

// Make db available to routes
app.locals.db = db;

app.use(express.json());
app.use(cors({
  origin: ['https://sonephet53.github.io', 'http://localhost:5173'],
  credentials: true
}));

readdirSync("./Routes").forEach(r => {
  console.log(`✅ Loading route: ${r}`);
  app.use("/api", require(`./Routes/${r}`));
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is runing on port ${PORT}`)
})