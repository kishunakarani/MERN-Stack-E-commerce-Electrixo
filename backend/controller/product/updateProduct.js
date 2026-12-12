const uploadproductpermission = require("../../helpers/permission")
const productModel = require("../../models/productModel")

async function updateProductcontroller(req,res){
    try {

        if(!uploadproductpermission(req.userId)){
            throw new Error("Permission denied")
        }
        
        const { _id , ...resBody} = req.body

        const updateproduct = await productModel.findByIdAndUpdate(_id,resBody)

        res.json({
            message : "product update successfully...",
            data : updateproduct,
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

module.exports = updateProductcontroller