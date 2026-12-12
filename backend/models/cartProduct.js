const mongoose = require('mongoose')

const addTocart = mongoose.Schema({

   productId : {
        ref : 'product',
        type : String
   },
   quantity : Number,
   userId : String

},{
    timestamps : true
})

const addTocartModel = mongoose.model("addToCart",addTocart)

module.exports = addTocartModel
