import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import summaryAPI from '../common';
import { useState } from 'react';
import VerticalCard from '../components/VerticalCard';

const SearchhProduct01 = () => {

  const query = useLocation()

  const [data,setdata] = useState([])
  const [loading,setloading] = useState(true)

  console.log("query",query.search);
  const fetchproduct = async() => {
      setloading(true)
      const response = await fetch(summaryAPI.searchproduct.url + query.search)
      const dataResponse = await response.json()
      setloading(false)

      setdata(dataResponse.data)
      // console.log("dataResponse",dataResponse);
      
  }

  useEffect(()=>{
    fetchproduct()
  },[query])
  
  return (
    <div className='container mx-auto p-4'>
        {
          loading && (
            <p className='text-lg text-center'>Loading......</p>
          )
        }
        <p className='text-lg font-semibold my-3'>Search Result : {data.length}</p>

        {
          data.length === 0 && !loading && (
            <p className='bg-white text-lg text-center p-4'>No Data Found......</p>
          )
        }

        {
           data.length !== 0 && !loading && (
              
              <VerticalCard loading={loading} data={data}></VerticalCard>
           )
        }
    </div>
  )
}

export default SearchhProduct01