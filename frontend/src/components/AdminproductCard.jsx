import React, { useState } from 'react'
import { MdModeEditOutline } from "react-icons/md";
import AdminEdirproduct from './AdminEdirproduct';
import displayINRCurrency from '../helpers/displayCurrency';

const AdminproductCard = ({
    data,
    fetchdata
}) => {

    const [editproduct,seteditproduct] = useState(false)

  return (
        <div className='bg-white p-4 rounded '>
              <div className='w-40'>
                <div className='w-32 h-32 flex justify-center items-center'>
                  <img src={data?.ProductImage[0]}  className=' mx-auto object-fill h-full'></img>
                </div>
              <h1 className='text-ellipsis line-clamp-2'>{data.productName}</h1>

              <p className='font-semibold'>
                {
                   displayINRCurrency(data.sellingPrice)
                }

                </p>
             
            <div className='w-fit ml-auto p-2 bg-green-100 hover:bg-green-600 rounded-full hover:text-white cursor-pointer' onClick={()=>seteditproduct(true)}>
                <MdModeEditOutline></MdModeEditOutline>
              </div>
              

              
              </div>

            {
                editproduct && (
                    <AdminEdirproduct productdata={data} onClose={()=>seteditproduct(false)} fetchdata={fetchdata}></AdminEdirproduct>
                )
            }
              
        </div>
  )
}

export default AdminproductCard