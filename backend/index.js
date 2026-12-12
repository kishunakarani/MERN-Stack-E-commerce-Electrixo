const express = require('express')
const cors = require('cors')
const connectDB = require('./Config/db')
const cookieParser = require('cookie-parser')
require('dotenv').config()
const router = require('./routes/index')


const app = express()

app.use(cors({

    origin : process.env.FRONTEND_URL,
    credentials : true
}
));

app.use(express.json())

app.use(cookieParser())

app.use("/api",router)

const PORT =  process.env.PORT 

connectDB().then(()=>{
    app.listen(PORT,()=>{
    console.log("server is running .....",PORT);
    
})
})
// app.listen(PORT,()=>{
//     console.log("server is running .....");
    
// })