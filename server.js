const express = require("express");
const dotenv = require("dotenv").config();
const port = process.env.PORT || 3300;
// const { db } = require("./db/db");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const cron = require("node-cron");

//express app
const app = express();

//middlewares
app.use(express.urlencoded());
app.use(express.json());
app.use(cors("*"));
if(process.env.ENV=='DEVELOPMENT'){
    app.use(morgan("dev"));
}

app.use("/test",require('./router/testRouter'));

app.listen(port,()=>{
    console.log(`Server running http://localhost:${port}`);
})
