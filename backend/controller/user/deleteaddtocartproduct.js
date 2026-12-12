const addTocartModel = require("../../models/cartProduct")

const deleteaddtocartproduct = async(req,res) => {

        try {

             const currentuserId = req.userId
             const addtocartproductId  = req.body._id

             const deleteproduct = await addTocartModel.deleteOne({_id : addtocartproductId})

            res.json({
                message : "product deleted from cart",
                error : false,
                success : true,
                data : deleteproduct
            })

            
        } catch (err) {
            res.status(400).json({
                message : err.message || err,
                error : true,
                success : false,
           
             })
        }

}

module.exports = deleteaddtocartproduct