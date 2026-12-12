import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import SignUp from "../pages/SignUp";
import Adminpanel from "../pages/Adminpanel";
import Allusers from "../pages/Allusers";
import Allproducts from "../pages/Allproducts";
import Categoryproduct from "../pages/Categoryproduct";
import Productdetails from "../pages/Productdetails";
import Carts from "../pages/Carts";
import SearchhProduct from "../pages/SearchhProduct01"
import Success from "../pages/Success";
import Cancel from "../pages/Cancel";
import Orderpage from "../pages/Orderpage";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: "",
        element: <Home></Home>,
      },
      {
        path: "Login",
        element: <Login></Login>,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword></ForgotPassword>,
      },
      {
        path: "sign-up",
        element: <SignUp></SignUp>,
      },
      {
        path : "product-category",
        element : <Categoryproduct></Categoryproduct>
      },
      {
        path : "product/:id",
        element : <Productdetails></Productdetails>
      },
      {
        path : "cart",
        element : <Carts></Carts>
      },
      {
        path : "search",
        element : <SearchhProduct></SearchhProduct>
      },
      {
        path : "success",
        element : <Success></Success>
      },
       {
        path : "cancel",
        element : <Cancel></Cancel>
      },
       {
        path : "order",
        element : <Orderpage></Orderpage>
      },
      {
        path: "admin-panel",
        element: <Adminpanel></Adminpanel>,
        children: [
          {
            path: "all-users",
            element: <Allusers></Allusers>,
          },
           {
            path: "all-products",
            element: <Allproducts></Allproducts>
          }
        ],
      },
    ],
  },
]);

export default router;
