const mongoose= require("mongoose");
const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const url="mongodb+srv://<db_username>:xNwKlZzzFozLqYpf@cluster0.lpywj1d.mongodb.net/?appName=Cluster0";

mongoose.connect(url)
    .then((result)=>{
        console.log("Database connected");
    }).catch((err)=>{
        console.log(err);
    });