const express =require("express");
const mongoose =require("mongoose");
const cors = require('cors');
const dotenv = require("dotenv");
const app = express();
const logger = require("morgan");
const mainRoute = require("./routes/index.js");
const port =5000;


app.use(cors({
    origin: 'http://localhost:5173'
}));

// Belirli başlıkları kabul etmek için
app.use(cors({
    allowedHeaders: ['Content-Type', 'Authorization']
}));
dotenv.config();

const connect = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongodb'ye erişim sağlandı.");

    }catch(error){
        throw error;

    }

}

app.get("/",(req,res) =>{
    res.send("Hello express.js");
});

//middlewares
app.use(logger("dev"));
app.use(express.json());

app.get("/api",(req,res)=>{
    res.send("Şuan Api'nin içindeyim.");

});

app.use("/api", mainRoute);

app.listen(port,()=>{
    connect();
    console.log('Sunucu 5000 portunda çalışıyor');

});
