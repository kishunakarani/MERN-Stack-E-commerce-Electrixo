const mongoose  = require('mongoose')

async function connectDB(){
    try {
        mongoose.connect(process.env.MONGODB_URL)
        console.log("connect to DB");
        
    } catch (error) {
        console.log(err);
        
    }
}

module.exports = connectDB