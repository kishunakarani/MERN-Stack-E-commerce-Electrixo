import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import summaryAPI from '../common'
import { Link } from 'react-router-dom'

const CategotyList = () => {

    const[categoryproduct,setcategoryproduct] = useState([])
    const[loading,setloading] = useState(false)


    const categoryloading = new Array(13).fill(null)


    const fetchCategoryProduct = async() => {
        setloading(true)
        const response = await fetch(summaryAPI.categoryproduct.url)
        const dataresponse = await response.json()
        setloading(false)
        setcategoryproduct(dataresponse.data)

    }

    useEffect(()=>{
        fetchCategoryProduct()
    },[])

  return (
    <div className='container mx-auto p-4'>
      <div className='flex items-center gap-4 justify-between overflow-scroll scrollbar-hidden'>
        {

            loading ? (
                    categoryloading.map((el,index) => {
                        return (
                            <div className='h-16 w-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-slate-200 animate-pulse' key={"categoryLoading"+index}>

                             </div>
                        )
                    })
                
                
            ) : (
                categoryproduct.map((product,index)=>{
                    return (
                        <Link to={"/product-category?Category="+product?.category} className='cursor-pointer' key={product?.category }>
                            <div className=' w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden p-4 bg-slate-200 flex items-center justify-center'>
                                <img src={product?.ProductImage[0]} alt={product?.category} className='h-full object-scale-down mix-blend-multiply hover:scale-125 transition-all'></img>
                            </div>
                            <p className='text-center text-sm md:text-base capitalize'>{product?.category}</p>
                        </Link>
                 )
            })
            )
        
      }
      </div>
    </div>
  )
}

export default CategotyList
