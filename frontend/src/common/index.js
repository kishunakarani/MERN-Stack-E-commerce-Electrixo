const backendDomain = "http://localhost:5000"

const summaryAPI = {
    signup : {       
        url : `${backendDomain}/api/signup`,    
        method : "post"
    },
    signin : {
        url : `${backendDomain}/api/signin`,
        method : "post"
    },
    current_user : {
        url : `${backendDomain}/api/user-details`,
        method : "get"
    },
    logout_user : {
        url : `${backendDomain}/api/userlogout`,
        method : "get"
    },
    alluser : {
        url : `${backendDomain}/api/all-user`,
        method : "get"
        
    },
    updateuser : {
        url : `${backendDomain}/api/update-user`,
        method : "post"
    },
    uploadProduct : {
        url : `${backendDomain}/api/upload-product`,
        method : "post"
    },
    allproduct : {
        url : `${backendDomain}/api/get-product`,
        method : "get"
    },
    updateproduct : {
        url : `${backendDomain}/api/update-product`,
        method : "post"
    },
    categoryproduct : {
        url : `${backendDomain}/api/get-categoryproduct`,
        method : "get"
    },
    categorywiseproduct : {
        url : `${backendDomain}/api/category-product`,
        method : "post"
    },
    productDetails : {
        url : `${backendDomain}/api/product-details`,
        method : "post"
    
    },
    addToCartProduct : {
        url : `${backendDomain}/api/addtocart`,
        method : "post"
        
    },
     addToCartProductcount : {
        url : `${backendDomain}/api/countaddtocartproduct`,
        method : "get"
        
    },
    addToCartProductview : {
        url : `${backendDomain}/api/view-cart-product`,
        method : "get"
        
    },
    updatecartproduct : {
        url : `${backendDomain}/api/update-cart-product`,
        method : "post"
        
    },
    deletecartproduct : {
        url : `${backendDomain}/api/delete-cart-product`,
        method : "post"
        
    },
    searchproduct : {
        url : `${backendDomain}/api/search`,
        method : "get"
        
    },
    filterproduct : {
        url : `${backendDomain}/api/filter-product`,
        method : "post"
        
    },
    payment : {
        url : `${backendDomain}/api/checkout`,
        method : "post"
        
    },
    getOrder : {
        url : `${backendDomain}/api/order-list`,
        method : "get"
        
    }
    



   
    
    
}

export default summaryAPI;