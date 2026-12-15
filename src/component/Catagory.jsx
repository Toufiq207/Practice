import React, { useState } from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import Flex from './Flex'
import { catagoryFuntion } from '../features/catagory/catagorySlice'
import { useDispatch, useSelector } from 'react-redux'
const Catagory = ({text, type}) => {
    //  const [catagory, setCatagory] = useState(false)
      const catagory=useSelector((state)=>state.catagory.value)
  const dispatch=useDispatch()
  
   const handlePlus =()=>{
    
    dispatch(catagoryFuntion(true))
  }
   const handleMinus =()=>{
    
    dispatch(catagoryFuntion(false))
  }
  return (
    <div>
        <Flex className='items-center justify-between py-5 border-b border-[#F0F0F0]'>
                <p className="text-base text-primary font-dm font-normal">{text}</p>
               {
               type==="true" ?
               <>
               { catagory ?  <FaMinus onClick={handleMinus} className="text-base text-primary font-dm font-normal" /> :  <FaPlus onClick={handlePlus} className="text-base text-primary font-dm font-normal" />
}
               </>: ""
               }
          </Flex>
 
    </div>
  )
}

export default Catagory