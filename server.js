const express = require("express");
const cors = require("cors");
const app = express();

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose = require("mongoose");
const employeeRoutes = require("./routes/employeeRoutes");

const loggerMiddleware = require("./middleware/loggerMiddleware");


// Middleware
app.use(cors());
app.use(express.json());

app.use(express.json());
app.use(loggerMiddleware);


// Routes

app.use("/employees", employeeRoutes);


app.get("/", (req, res) => {

  res.send("Employee Management API Running");

});


// mongoose.connect("mongodb://Gunjan_1201:Gunjan1234@ac-1axnm4t-shard-00-00.it2veu4.mongodb.net:27017,ac-1axnm4t-shard-00-01.it2veu4.mongodb.net:27017,ac-1axnm4t-shard-00-02.it2veu4.mongodb.net:27017/?ssl=true&replicaSet=atlas-sj6802-shard-0&authSource=admin&appName=Cluster0")


mongoose.connect("mongodb://Gunjan_1201:Gunjan1234@ac-1axnm4t-shard-00-00.it2veu4.mongodb.net:27017,ac-1axnm4t-shard-00-01.it2veu4.mongodb.net:27017,ac-1axnm4t-shard-00-02.it2veu4.mongodb.net:27017/ems?ssl=true&replicaSet=atlas-sj6802-shard-0&authSource=admin&appName=Cluster0")


.then(()=>{
  console.log("Connected to MongoDB");
})
.catch((err)=>{
  console.log(err);
});

app.listen(5000, () => {

  console.log("Server Running on Port 5000");

});
