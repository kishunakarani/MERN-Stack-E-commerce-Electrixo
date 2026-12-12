import React, { useContext, useState } from 'react'
import signin from '../assest/signin.gif';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import summaryAPI from '../common';
import { toast } from 'react-toastify';
import Context from '../context';

const Login = () => {

    const [showpassword,setshowpassword] = useState(false);
    const [data,setdata] = useState({

        email : "",
        password : "",
    })

    const Navigate = useNavigate()

    const { fetchuserdetails , fetchuseraddtocart} = useContext(Context)

    // console.log("generalContext",generalContext.fetchuserdetails());
    


    const handleOnChange = (e) => {
        const {name  , value} = e.target;

        setdata((preve)=>{
            return {

                ...preve,
                [name] : value
            }
        })

    }

    const hamdleSubmit = async(e) => {

        e.preventDefault();

        const dataResponse = await fetch(summaryAPI.signin.url,{
            method : summaryAPI.signin.method,
            credentials : 'include',
            headers : {
                "content-type" : "application/json"
            },
            body : JSON.stringify(data)
        })

        const dataApi = await dataResponse.json()

        if(dataApi.success){
            toast.success(dataApi.message)
            Navigate('/')
            fetchuserdetails()
            fetchuseraddtocart()
        }

        if(dataApi.error){
            toast.error(dataApi.message)
        }
    }


    console.log("data",data);
    

  return (
    <section id="login">
        <div className='mx-auto container p-4'>

            <div className='bg-white p-5 w-full max-w-sm mx-auto'>

                <div className='w-20 h-20 mx-auto'>
                    <img src={signin}  alt="login icon"></img>
                </div>

                <form className="pt-6 flex flex-col gap-2" onSubmit={hamdleSubmit}>
                    <div className='grid'>
                        <label>Email : </label>
                        <div className='bg-slate-200 p-2' >
                            <input 
                            type="email" 
                            placeholder='enter email' 
                            name='email'
                            value={data.email}
                            onChange={handleOnChange}
                            className='w-full h-full outline-none bg-transparent'></input>
                        </div>
                        
                    </div>

                    <div>
                        <label>Password : </label>
                        <div className='bg-slate-200 p-2 flex'>
                            <input type=  {showpassword ? "text ": "password"}
                            name='password'
                            value={data.password}
                            onChange={handleOnChange}
                            placeholder='enter password' className='w-full h-full outline-none  bg-transparent'></input>
                            <div className='cursor-pointer text-xl' onClick={()=>setshowpassword((preve) => !preve)}>
                                <span>
                                    {
                                        showpassword ? 
                                        (
                                                <FaEyeSlash></FaEyeSlash>
                                        ) : 
                                        (
                                                <FaEye></FaEye>
                                        ) 
                                    }
                                
                                </span>
                            </div>
                        </div>
                        <Link to={"/forgot-password"} className='block w-fit ml-auto hover:underline hover:text-red-600'>
                                    forgot password ?
                        </Link>
                    </div>

                    <button className='bg-red-600 hover:bg-red-700 text-white px-6 py-2 w-full max-w-[150px]  rounded-full hover:scale-110 transition-all mx-auto block mt-6 '>Login</button>
                </form>

                <p className='my-5'>Don't have account ? <Link to={"/sign-up"} className='text-red-600  hover:text-red-700 hover:underline'>sign-up</Link></p>
            </div>
        </div>
    </section>
  )
}

export default Login