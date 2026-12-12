import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import ProductCategory from '../helpers/ProductCategory';
import VerticalCard from '../components/VerticalCard';
import summaryAPI from '../common';

const Categoryproduct = () => {

    const [data,setdata] = useState([])
    const navigate = useNavigate()
    const [loading,setloading] = useState(false)
    const location = useLocation()
    const urlsearch = new URLSearchParams(location.search)
    const urlcategorylistinarray = urlsearch.getAll("Category")

    const urlcategorylistobject = {}
    urlcategorylistinarray.forEach(el =>{
      urlcategorylistobject[el] = true
    })

    // console.log("urlcategorylistobject",urlcategorylistobject); 
    // console.log("urlcategorylistinarray",urlcategorylistinarray);

    const [selectcategory,setselectcategory] = useState(urlcategorylistobject)
    const [filtercategorylist,setfiltercategorylist] = useState([])

    const [sortby,setsortby] = useState("")
    console.log("sortby",sortby);
    
    // console.log("category",params);
    
    const fetchdata = async() => {
        const response = await fetch(summaryAPI.filterproduct.url,{
          method : summaryAPI.filterproduct.method,
          headers : {
            'content-type' : 'application/json'
          },
          body : JSON.stringify({
            category : filtercategorylist
          })
        })

        const dataresponse = await response.json()
        setdata(dataresponse?.data || [])
        // console.log("dataresponse",dataresponse);
        

      }

       // console.log("category",params?.categoryName);

       const handleSelectCategory = async(e) => {
        const { name , value , checked} = e.target

        setselectcategory((preve)=>{
          return{
            ...preve,
            [value] : checked
          }
        })          
       }

      //  console.log("selectcategory",selectcategory);

      useEffect(()=>{
        fetchdata()
      },[filtercategorylist])

       useEffect(()=>{
          const arrayofcategory = Object.keys(selectcategory).map(categorykeyName => {
            if(selectcategory[categorykeyName]){
              return categorykeyName
            }
            return null 
               
          }).filter(el => el)
          setfiltercategorylist(arrayofcategory)
          //format for url change when change on the checkbox

          const urlformat = arrayofcategory.map((el,index) => {
            if((arrayofcategory.length - 1) === index){
              return `Category=${el}`
            }
             return `Category=${el}&&`
          })
          // console.log("urlformat",urlformat.join(""));
          
          navigate("/product-category?"+urlformat.join(""))
          // product-category?Category=airpodes&&Category=Mouse
          // console.log("selected c",arrayofcategory);
       },[selectcategory])

       const handleOnChangeSortBy = (e) => {
          const { value } = e.target
          setsortby(value)
          if(value === "asc"){
            setdata(preve => preve.sort((a,b)=>a.sellingPrice - b.sellingPrice))
          }

          if(value === "dsc"){
            setdata(preve => preve.sort((a,b)=>b.sellingPrice - a.sellingPrice))
          }
       }
       
       useEffect(()=>{

       },[sortby])
  return (
    <div className='container mx-auto p-4'> 
      {/* desktop version */}
      <div className='hidden lg:grid grid-cols-[200px,1fr]'>
        {/* left side */}
        
        <div className='bg-white p-2 min-h-[calc(100vh-120px)] overflow-y-scroll'>
          {/* Sort BY */}
          <div className=''>
              <h3 className=' text-base uppercase font-medium text-slate-500 border-b pb-1 border-slate-300'>Sort by</h3>

              <form className='text-sm flex flex-col gap-2 py-2'>

                <div className='flex items-center gap-3'>
                  <input  type="radio" name="sortBy" checked={sortby === 'asc'} onChange={handleOnChangeSortBy}  value={"asc"}></input>
                  <label>Price - Low to High</label>
                </div>

                <div className='flex items-center gap-3'>
                  <input  type="radio" name="sortBy" checked={sortby === 'dsc'} onChange={handleOnChangeSortBy} value={"dsc"}></input>
                  <label>Price - High to Low</label>
                </div>
              </form>    
          </div>

          {/* filter BY */}
          <div className=''>
              <h3 className=' text-base uppercase font-medium text-slate-500 border-b pb-1 border-slate-300'>Category</h3>

              <form className='text-sm flex flex-col gap-2 py-2'>

               {
                  ProductCategory.map((CategoryName,index)=>{
                      return(
                        <div className='flex items-center gap-3'>
                          <input type='checkbox' name={'category'}  checked={selectcategory[CategoryName?.value]} value={CategoryName?.value} id={CategoryName?.value} onChange={handleSelectCategory}></input>
                          <label html={CategoryName?.value}>{CategoryName?.label}</label>
                        </div>
                      )
                })
               }
              </form>
          </div>
        </div>

        {/* right side {product}*/}

       <div className='px-4'>
        <p className='font-medium text-slate-800 text-lg my-2'>Search Result : {data.length}</p>
         <div className='min-h-[calc(100vh-120px)] overflow-y-scroll max-h-[calc(100vh-120px)]'>
          {
            data.length !== 0  &&  (
              <VerticalCard data={data} loading={loading}></VerticalCard>
            )
          }
            
        </div>
       </div>
      </div>
    </div>
  )
}

export default Categoryproduct
