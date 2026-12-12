import React, { useEffect, useState } from 'react'
import Uploadproduct from '../components/Uploadproduct'
import summaryAPI from '../common'
import AdminproductCard from '../components/AdminproductCard'


const Allproducts = () => {

  const [openuploadproduct,setopenuploadproduct] = useState(false)
  const [allproduct,setallproduct] = useState([])

  const fetchallproduct = async() => {

    const response = await fetch(summaryAPI.allproduct.url)
    const dataResponse = await response.json()

    console.log("dataResponse",dataResponse);
    

    setallproduct(dataResponse?.data || [])

  }

  useEffect(()=>{
    fetchallproduct()
  },[])


  return (
    <div>
      <div className='bg-white py-2 px-4 flex justify-between items-center'>
        <h2 className='font-bold text-lg'>All Product</h2>
        <button className='border-2 border-red-600  text-red-600 hover:bg-red-600 hover:text-white 
        transition-all py-1 px-3 rounded-full' onClick={()=>setopenuploadproduct(true)}>Upload Product</button>
      </div>


      {/* all product */}
      <div className='flex items-center flex-wrap gap-5 py-4 h-[calc(100vh-190px)] overflow-y-scroll'>

      {
        allproduct.map((product,index) => {
          return (
            <AdminproductCard data={product} key={index+"allproduct"} fetchdata={fetchallproduct}></AdminproductCard>
            
          )
        })
      }
      </div>


{/* upload product component */}

    {
      openuploadproduct && (
           <Uploadproduct  onClose={()=>setopenuploadproduct(false)} fetchdata={fetchallproduct}></Uploadproduct>
      )
    }
     
    </div>
  )
}

export default Allproducts