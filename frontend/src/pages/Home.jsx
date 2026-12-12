import React from 'react'
import CategotyList from '../components/CategotyList'
import Bannerproduct from '../components/Bannerproduct'
import Horizontalcardproduct from '../components/Horizontalcardproduct'
import Verticalcardproduct from '../components/Verticalcardproduct'

const Home = () => {
  return (
    <div>
      <CategotyList></CategotyList>
      <Bannerproduct></Bannerproduct>

      <Horizontalcardproduct  category={"airpodes"} heading={"Top's Airpodes"} ></Horizontalcardproduct>
      <Horizontalcardproduct  category={"watches"} heading={"Top's watches"} ></Horizontalcardproduct>

      <Verticalcardproduct category={"mobiles"} heading={"Top's mobiles"}></Verticalcardproduct>
      <Verticalcardproduct category={"Mouse"} heading={"Top's Mouse"}></Verticalcardproduct>
      <Verticalcardproduct category={"televisions"} heading={"Top's televisions"}></Verticalcardproduct>
      <Verticalcardproduct category={"camera"} heading={"Top's camera"}></Verticalcardproduct>
      <Verticalcardproduct category={"earphones"} heading={"Top's earphones"}></Verticalcardproduct>
      <Verticalcardproduct category={"speakers"} heading={"Top's speakers"}></Verticalcardproduct>
      <Verticalcardproduct category={"refrigerator"} heading={"Top's refrigerator"}></Verticalcardproduct>
      <Verticalcardproduct category={"trimmers"} heading={"Top's trimmers"}></Verticalcardproduct>

      
    </div>
  )
}

export default Home