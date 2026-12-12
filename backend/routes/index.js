const express = require('express');

const userSignupController = require('../controller/user/userSignup');
const usersignincontroller = require('../controller/user/userSignin');
const userDetailscontroller = require('../controller/user/userDetails');
const authToken = require('../middleware/authToken');
const userlogout = require('../controller/user/userlogout');
const allusers = require('../controller/user/alluser');
const updateuser = require('../controller/user/updateuser');
const UploadProductController = require('../controller/product/UploadProduct');
const getproductcontroller = require('../controller/product/getProduct');
const updateProductcontroller = require('../controller/product/updateProduct');
const getCategoryProduct = require('../controller/product/getCategoryProductOne');
const getcategorywiseproduct = require('../controller/product/getcategorywiseproduct');
const getProductdetails = require('../controller/product/getProductdetails');
const addTocartController = require('../controller/user/addTocartController');
const countaddtocartproduct = require('../controller/user/countaddtocartproduct');
const addtocartviewproduct = require('../controller/user/addtocartviewproduct');
const UpdateAddToCartProduct = require('../controller/user/UpdateAddToCartProduct');
const deleteaddtocartproduct = require('../controller/user/deleteaddtocartproduct');
const SearchProduct = require('../controller/product/SearchProduct');
const filterproductcontroller = require('../controller/product/filterproduct');
const PaymentController = require('../controller/order/paymentcontroller');
const webhooks = require('../controller/order/Webhook');
const orderController = require('../controller/order/orderController');
// const Webhook = require('../controller/order/Webhook');


const router = express.Router()


router.post("/signup",userSignupController)
router.post("/signin",usersignincontroller)
router.get("/user-details",authToken, userDetailscontroller)
router.get("/userlogout",userlogout)


//admin-panel

router.get("/all-user",authToken,allusers)
router.post("/update-user",authToken,updateuser)

//product
router.post("/upload-product",authToken,UploadProductController)
router.get("/get-product",getproductcontroller)
router.post("/update-product",authToken,updateProductcontroller)
router.get("/get-categoryproduct",getCategoryProduct)
router.post("/category-product",getcategorywiseproduct)
router.post("/product-details",getProductdetails)
router.get("/search",SearchProduct)
router.post("/filter-product",filterproductcontroller)

// user add to cart

router.post("/addtocart",authToken,addTocartController)
router.get("/countaddtocartproduct",authToken,countaddtocartproduct)
router.get("/view-cart-product",authToken,addtocartviewproduct)
router.post("/update-cart-product",authToken,UpdateAddToCartProduct)
router.post("/delete-cart-product",authToken,deleteaddtocartproduct)


//payment and order
router.post("/checkout",authToken,PaymentController)
router.post("/webhook",webhooks) //api/webhook
router.get("/order-list",authToken,orderController)


module.exports = router;