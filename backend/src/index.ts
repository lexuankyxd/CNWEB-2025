import express from 'express';
import formRouter from './routers/form';
import { config } from 'dotenv';
const cors = require("cors")
config({path: "../.env"})
const app = express();
// const PORT = 3000;
app.use(cors());
app.use(express.json());
app.use("/form", formRouter);

app.get('/', (req, res) => {
  res.send('Hello from TypeScript ESM backend!');
});

app.listen(process.env.BE_PORT, () => {
  console.log(`Server running on http://localhost:${process.env.BE_PORT}`);
});
