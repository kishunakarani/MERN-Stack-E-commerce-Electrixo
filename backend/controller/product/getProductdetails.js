const productModel = require("../../models/productModel")

const getProductdetails = async(req,res) => {
        try {
            const { ProductId } = req.body
            const product = await productModel.findById(ProductId)

            res.json({
                data : product,
                message : "ok",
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

module.exports = getProductdetails