import React, { useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import fetchcategorywiseproduct from '../helpers/fetchcategorywiseproduct'
import displayINRCurrency from '../helpers/displayCurrency'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import addtocart from '../helpers/Addtocart'
import Context from '../context'
import { useContext } from 'react'

const Verticalcardproduct = ({category , heading}) => {

    const [data,setdata] = useState([])
    const [loading,setloading] = useState(true)
    const loadinglist = new Array(13).fill(null)

    const [scroll,setscroll] = useState(0)
    const scrollElement = useRef()

     const {  fetchuseraddtocart} = useContext(Context)
        
        const handleaddToCart = async(e,id) => {
              await addtocart(e,id)
              fetchuseraddtocart()
             }

    const fetchdata  = async() => {
      setloading(true)
      const categoryproduct = await fetchcategorywiseproduct(category)
      setloading(false)

      console.log("horizontal data",categoryproduct.data);
      
      setdata(categoryproduct?.data)

    }

    useEffect(()=>{
      fetchdata()
    },[])

    const scrollRight = () => {
      scrollElement.current.scrollLeft += 300
    }

     const scrollLeft = () => {
      scrollElement.current.scrollLeft -= 300
    }

  return (
    <div  className='container mx-auto px-4 my-6 relative'>
        <h2 className='text-2xl font-semibold py-4'>{heading}</h2>

        <div className='flex items-center gap-4 md:gap-6 overflow-x-scroll scrollbar-hidden transition-all' ref={scrollElement}>

          <button  className='bg-white shadow-md rounded-full p-1 absolute left-0 text-lg hidden md:block' onClick={scrollLeft}><FaAngleLeft></FaAngleLeft></button>
          <button  className='bg-white shadow-md rounded-full p-1 absolute right-0 text-lg hidden md:block' onClick={scrollRight}><FaAngleRight></FaAngleRight></button>


      {

        loading ? (
          loadinglist.map((product,index)=>{
            return (
            <div className='w-full min-w-[280px]  md:min-w-[320px] max-w-[280px] md:max-w-[320px] bg-white rounded-sm shadow'>
              <div className='bg-slate-200 h-48  p-4 min-w-[280px] md:min-w-[145px] flex items-center justify-center animate-pulse'>
              
            </div>

            <div className='p-4 grid gap-3'>
                <h2 className='font-medium text-base md:text-lg text-ellipsis line-clamp-1 text-black p-1 py-2 animate-pulse rounded-full bg-slate-200'></h2>
                <p className='capitalize text-slate-500 p-1 animate-pulse rounded-full bg-slate-200 '></p>
                <div className='flex gap-3'>
                  <p className='text-red-600 font-medium p-1 animate-pulse rounded-full bg-slate-200 w-full py-2'></p>
                   <p className='text-slate-500 line-through p-1 animate-pulse rounded-full bg-slate-200 w-full py-2'></p>
                </div>

                <button className='text-sm  hover:bg-red-700 text-white px-3 rounded-full bg-slate-200 py-2 animate-pulse'></button>
            </div>
        </div>
            )
          })
        ) : (
            data.map((product,index)=>{
            return (
            <Link to={"product/"+product?._id}  className='w-full min-w-[280px]  md:min-w-[320px] max-w-[280px] md:max-w-[320px] bg-white rounded-sm shadow'>
              <div className='bg-slate-200 h-48  p-4 min-w-[280px] md:min-w-[145px] flex items-center justify-center'>
              <img src={product.ProductImage[0]} className='object-scale-down h-full hover:scale-110 translate-all mix-blend-multiply'></img>
            </div>

            <div className='p-4 grid gap-3'>
                <h2 className='font-medium text-base md:text-lg text-ellipsis line-clamp-1'>{product?.productName}</h2>
                <p className='capitalize text-slate-500'>{product?.category}</p>
                <div className='flex gap-3'>
                  <p className='text-red-600 font-medium'>{displayINRCurrency(product?.sellingPrice)}</p>
                   <p className='text-slate-500 line-through'>{displayINRCurrency(product?.price)}</p>
                </div>

                <button className='text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-0.5 rounded-full' onClick={(e)=>handleaddToCart(e,product?._id)}>Add to cart</button>
            </div>
        </Link>
            )
          })
        )
          
        }
        </div>
       



    </div>
  )
}

export default Verticalcardproduct
