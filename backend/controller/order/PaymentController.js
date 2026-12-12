const stripe = require("../../Config/Stripe")
const userModel = require("../../models/userModel")

const PaymentController = async(request,response) => {
    try {

        const { cartItems } = request.body
        // console.log("cartItems",cartItems);
        

        const user = await userModel.findOne({ _id : request.userId})
        const params = {
            submit_type : 'pay',
            mode : "payment",
            payment_method_types : ['card'],
            billing_address_collection : 'auto',
            shipping_options : [
                {
                    shipping_rate : 'shr_1UHQi3COt12IJY7i6rZhuCuf'
                }
            ],
            customer_email  : user.email,
            metadata : {
                userId : request.userId
            },
            line_items : cartItems.map((item,index) => {
                return {
                    price_data : {
                        currency : 'inr',
                        product_data : {
                            name : item.productId.productName,
                            images : item.productId.ProductImage,
                            metadata : {
                                productId : item.productId._id
                            }
                        },
                        unit_amount : Math.round(item.productId.sellingPrice * 100)
                    },
                    adjustable_quantity : {
                        enabled : true,
                        minimum : 1
                    },
                    quantity : item.quantity
                }
            }),
            success_url : `${process.env.FRONTEND_URL}/success`,
            cancel_url : `${process.env.FRONTEND_URL}/cancel`
                   
        }

        const session  = await stripe.checkout.sessions.create(params)
        response.status(303).json(session)

    } catch (err) {
        response.status(400).json({
            message : err.message || err,
            error : true,
            success : false,
           
        })
    }
}

module.exports = PaymentController