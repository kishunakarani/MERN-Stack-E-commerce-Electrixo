const addTocartModel = require("../../models/cartProduct")

const addtocartviewproduct = async(req,res) => {

    try {
        const currentUser = req.userId

        const allproduct = await addTocartModel.find({
            userId : currentUser
        }).populate("productId")

        res.json({
            data  : allproduct,
            success : true,
            error : false
        })

    } catch (err) {
         res.status(400).json({
            message : err.message || err,
            error : true,
            success : false,
           
        })
    }

}
module.exports = addtocartviewproduct