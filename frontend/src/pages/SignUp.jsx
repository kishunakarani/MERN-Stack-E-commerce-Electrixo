import React, { useState } from "react";
import Loginicon from "../assest/signin.gif";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { data, Link, useNavigate } from "react-router-dom";
import ImageToBAse64 from "../helpers/ImageToBAse64";
import summaryAPI from "../common";
import { toast } from 'react-toastify';


const SignUp = () => {
  const [showpassword, setshowpassword] = useState(false);
  const [showconfirmpassword,setshowconfirmpassword] = useState(false);

  const [data, setdata] = useState({
    email: "",
    password: "",
    name:"",
    confirmpassword:"",
    profilepic:""
  });

  const Navigate = useNavigate()

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setdata((preve) => {
      return {
        ...preve,
        [name]: value,
      };
    });
  };


   const handleUploadPic = async(e) => {
    const file = e.target.files[0];


    const imagepic = await ImageToBAse64(file);

    console.log("imagepic",imagepic);
    
    setdata((preve)=>{
      return {
        ...preve,
        profilepic : imagepic
      }
    })
    // console.log("file", file);
    
    }


  const hamdleSubmit = async(e) => {
    e.preventDefault();


    if(data.password === data.confirmpassword){
         const dataResponse = await fetch(summaryAPI.signup.url,{
      method : summaryAPI.signup.method,
      headers : {
        "content-type" : "application/json",
      },
      body : JSON.stringify(data)
    })
    const dataAPI = await dataResponse.json();


    if(dataAPI.success){
      toast.success(dataAPI.message)
      Navigate("/Login")
    }

     if(dataAPI.error){
      toast.error(dataAPI.message)
    }

      // toast(dataAPI.message)
    // console.log("data",dataAPI);
    
    }else{
      toast.error("please check password and confirm password")
      // console.log("please check password and confirm password");
      
    }
  };
    

   


 
  // console.log("data", data);

  return (
    <section id="signup">
      <div className="mx-auto container p-4">
        <div className="bg-white p-5 w-full max-w-sm mx-auto">
          <div className="w-20 h-20 mx-auto relative overflow-hidden rounded-full">
            
            <div>
              <img src={ data.profilepic || Loginicon} alt="login icon"></img>
            </div>
            <form>
              <label>
                <div className="text-xs bg-opacity-80 bg-slate-200 pb-4 pt-2 cursor-pointer text-center absolute bottom-0 w-full">
              upload photo
            </div>
                <input type="file" className="hidden" onChange={handleUploadPic}></input>
              </label>
              
            </form> 
          </div>

          <form className="pt-6 flex flex-col gap-2" onSubmit={hamdleSubmit}>
            <div className="grid">
              <label>Name : </label>
              <div className="bg-slate-200 p-2">
                <input
                  type="text"
                  placeholder="enter email"
                  name="name"
                  value={data.name}
                  onChange={handleOnChange}
                  required
                  className="w-full h-full outline-none bg-transparent"
                ></input>
              </div>
            </div>
            <div className="grid">
              <label>Email : </label>
              <div className="bg-slate-200 p-2">
                <input
                  type="email"
                  placeholder="enter email"
                  name="email"
                  value={data.email}
                  onChange={handleOnChange}
                  required
                  className="w-full h-full outline-none bg-transparent"
                ></input>
              </div>
            </div>

            <div>
              <label>Password : </label>
              <div className="bg-slate-200 p-2 flex">
                <input
                  type={showpassword ? "text " : "password"}
                  name="password"
                  value={data.password}
                  onChange={handleOnChange}
                  required
                  placeholder="enter password"
                  className="w-full h-full outline-none  bg-transparent"
                ></input>
                <div
                  className="cursor-pointer text-xl"
                  onClick={() => setshowpassword((preve) => !preve)}
                >
                  <span>
                    {showpassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label>Confirm Password : </label>
              <div className="bg-slate-200 p-2 flex">
                <input
                  type={showconfirmpassword ? "text " : "password"}
                  name="confirmpassword"
                  value={data.confirmpassword}
                  onChange={handleOnChange}
                  required
                  placeholder="enter password"
                  className="w-full h-full outline-none  bg-transparent"
                ></input>
                <div
                  className="cursor-pointer text-xl"
                  onClick={() => setshowconfirmpassword((preve) => !preve)}
                >
                  <span>
                    {showconfirmpassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                  </span>
                </div>
              </div>
            </div>

            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 w-full max-w-[150px]  rounded-full hover:scale-110 transition-all mx-auto block mt-6 ">
              Sign Up
            </button>
          </form>

          <p className="my-5">
            Already have an Acoount ?
            <Link
              to={"/Login"}
              className="text-red-600  hover:text-red-700 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
