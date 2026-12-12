const addTocartModel = require("../../models/cartProduct")

const addTocartController = async(req,res) => {

    try {
        const { productId } = req?.body
        const currentUser =   req.userId

        const isProductAvailable = await addTocartModel.findOne({ productId })

        console.log( "isProductAvailable",  isProductAvailable);
        

        if(isProductAvailable){
            return res.json({
                message : "Already exist in Add to Cart",
                success : false,
                error : true
            })
        }

        const payload = {
            productId : productId,
            quantity : 1,
            userId : currentUser
        }

        const newAddtocart = new addTocartModel(payload)
        const saveProduct =  await newAddtocart.save()

        return res.json({
            data : saveProduct,
            message : "Product Added In cart",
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

module.exports = addTocartController