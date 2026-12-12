import React, { useEffect, useState } from 'react'


import img01 from '../assest/banner/img1.webp'
import img02 from '../assest/banner/img2.webp'
import img03 from '../assest/banner/img3.jpg'
import img04 from '../assest/banner/img4.jpg'
import img05 from '../assest/banner/img5.webp'

import imgmobile1 from '../assest/banner/img1_mobile.jpg'
import imgmobile2 from '../assest/banner/img2_mobile.webp'
import imgmobile3 from '../assest/banner/img3_mobile.jpg'
import imgmobile4 from '../assest/banner/img4_mobile.jpg'
import imgmobile5 from '../assest/banner/img5_mobile.png'

import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";

const Bannerproduct = () => {

    const [currentimage,setcurrentimage] = useState(0)

    const desktopimages = [
        img01,
        img02,
        img03,
        img04,
        img05
    ]

    const mobileimages = [
        imgmobile1,
        imgmobile2,
        imgmobile3,
        imgmobile4,
        imgmobile5
    ]

    const nextimage = () => {
        if(desktopimages.length - 1 > currentimage){
            setcurrentimage(preve => preve + 1)
        }
    }

     const preveimage = () => {
        if( currentimage != 0){
            setcurrentimage(preve => preve - 1)
        }
    }

    useEffect(()=>{

        const interval = setInterval(()=>{
            if(desktopimages.length - 1 > currentimage){
             nextimage()   
            }else{
                setcurrentimage(0)
            }
        },5000)

        return ()=> clearInterval(interval)

    },[currentimage])

  return (
    <div className='container mx-auto px-4 rounded'>
        <div className='h-56 md:h-72 w-full bg-slate-200 relative'>

            <div className='absolute z-10 h-full w-full md:flex items-center hidden'>
                <div className='flex justify-between w-full text-2xl'>
                     <button onClick={preveimage} className='bg-white shadow-md rounded-full p-1'><FaAngleLeft></FaAngleLeft></button>
                     <button onClick={nextimage} className='bg-white shadow-md rounded-full p-1'><FaAngleRight></FaAngleRight></button>
                </div>                 
            </div>

            {/* desktop and tablet version */}
            <div className='hidden md:flex h-full w-full overflow-hidden'>
                {
                desktopimages.map((imageURL,index) => {
                    return (
                        <div className='w-full h-full min-w-full min-h-full transition-all' key={imageURL} style={{transform : `translateX(-${currentimage * 100}%)`}}>
                            <img src={imageURL} className='w-full h-full'></img>
                        </div>
                    )
                })
            }
            </div>

            {/* mobile version */}
            <div className='flex h-full w-full overflow-hidden md:hidden'>
                {
                mobileimages.map((imageURL,index) => {
                    return (
                        <div className='w-full h-full min-w-full min-h-full transition-all' key={imageURL} style={{transform : `translateX(-${currentimage * 100}%)`}}>
                            <img src={imageURL} className='w-full h-full object-cover'></img>
                        </div>
                    )
                })
            }
            </div>

            

        </div>
    </div>
  )
}

export default Bannerproduct
