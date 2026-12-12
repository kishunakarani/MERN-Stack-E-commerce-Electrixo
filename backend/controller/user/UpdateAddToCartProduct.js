const  addTocartModel = require("../../models/cartProduct")

const UpdateAddToCartProduct = async(req,res) => {


        try {
            const currentuserId = req.userId

            const addtocartproductId  = req?.body?._id
            const qty = req.body.quantity


            const updateproduct = await addTocartModel.updateOne({_id : addtocartproductId} ,{
                ...(qty && {quantity : qty})
            })

            res.json({
                message : "product updated",
                data : updateproduct,
                error : false,
                success : true
            })


        } catch (err) {
             res.status(400).json({
                message : err.message || err,
                error : true,
                success : false,
           
             })
        }


}

module.exports = UpdateAddToCartProduct