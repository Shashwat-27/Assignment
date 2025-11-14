require("dotenv").config();
const express = require("express");

const cors = require("cors");

const app = express();

const authRoute = require("./router/auth-router");

const contactRoute = require("./router/contact-auth");

const connectDB = require("./utils/db");
const errorMiddleware = require("./middleware/error-middleware");

//lets tackle cors
const corsOption={
  origin:"http://localhost:5173",
  methods:"GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials:true
}

app.use(cors(corsOption));

app.use(express.json());


// mount the router
app.use("/api/auth",authRoute);
app.use("/api/form",contactRoute);

app.use(errorMiddleware);


connectDB().then(() =>{
  app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
})
});

