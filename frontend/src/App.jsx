// import heroImg from "./assets/hero.png";
import "./App.css";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import { useEffect } from "react";
import summaryAPI from "./common";
import Context from "./context";
import { useDispatch } from "react-redux";
import { setuserdetails } from "./store/Userslice";
import { useState } from "react";

function App() {

  const dispatch = useDispatch();
  const [cartproductcount,setcartproductcount] = useState(0)

    const fetchuserdetails =  async() => {
         
      const dataResponse = await fetch(summaryAPI.current_user.url,{
        method : summaryAPI.current_user.method,
        credentials : 'include'
      })

      const dataAPI = await dataResponse.json()


      if(dataAPI.success){
          dispatch(setuserdetails(dataAPI.data))
      }

      // console.log("user-data",dataResponse);
      

    }

    const fetchuseraddtocart = async() => {
        const dataResponse = await fetch(summaryAPI.addToCartProductcount.url,{
        method : summaryAPI.addToCartProductcount.method,
        credentials : 'include'
      })

      const dataAPI = await dataResponse.json()

      setcartproductcount(dataAPI?.data?.count)
    }

useEffect(()=>{
    // user details
    fetchuserdetails()

    // user details cart product
    fetchuseraddtocart()

},[])


  return (
    <>
<Context.Provider value={{
  fetchuserdetails, // user details fetch
  cartproductcount ,// current user add to cart product count
   fetchuseraddtocart
}}>
        <ToastContainer
          position="top-center"
        ></ToastContainer>

      <Header></Header>
      <main className="min-h-[calc(100vh-120px)] pt-16">
        <Outlet></Outlet>
      </main>

      <Footer></Footer>
      </Context.Provider>
    </>
  );
}

export default App;
