const uploadproductpermission = require("../../helpers/permission")
const productmodel = require("../../models/productModel")

async function UploadProductController(req,res){

    try {

        const sessionuserId = req.userId

        if(!uploadproductpermission(sessionuserId)){
            throw new Error("permission denied")
        }
         
        const uploadProduct = new  productmodel(req.body)
        const saveproduct = await uploadProduct.save()

        res.status(201).json({
            message : "product Upload successfully...",
            error : false,
            success : true,
            data : saveproduct
        })


    } catch (err) {
        res.status(400).json({
            message : err.message || err,
            error : true,
            success : false,
           
        })
    }
}

module.exports = UploadProductController