import React from 'react'
import Image from './Image'

import Flex from './Flex'
import { FaCodeCompare, FaHeart } from 'react-icons/fa6'
import { FaShoppingCart } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { addtocrtFunction } from '../features/addtocart/addtocrtSlice'
const Cart = ({img, title,price}) => {
  const dispatch=useDispatch()
  const handleAddToCart=()=>{
    
    dispatch(addtocrtFunction({
      name:title,
      price:price,
      img:img,
      quantity:1
    }))
  }
  return (
    <div className='w-[370px] relative group '>
       <div className=' relative overflow-hidden'>
         <div className='w-full'>
            <Image className='w-full' src={img}/>
        </div>
        <div className='w-full  bg-white absolute -bottom-0 left-0
        group-hover:bottom-[92px] opacity-0 group-hover:opacity-100 duration-500 '>



            <ul className='flex flex-col items-end py-6 px-8 gap-y-4 cursor-pointer'>
                <li>Add to Wish List<FaHeart className='inline text-sm ml-4'/></li>
                <li>Compare<FaCodeCompare className='inline text-sm ml-4'/></li>
                <li onClick={handleAddToCart}>Add to Cart<FaShoppingCart className='inline text-sm ml-4'/></li>
            </ul>
        </div>
       <Flex className='justify-between items-center pt-6 pb-4'>
         <h4 className='text-xl text-secondary font-dm font-bold'>{title}</h4>
        <p className='text-base text-primary font-dm font-normal'>${price}</p>
       </Flex>
       <p className='text-base text-primary font-dm font-normal'>Black</p>
       <button className='py-2 px-8 bg-black text-sm text-white font-dm font-bold absolute top-5 left-5'>New</button>
       </div>
    </div>
  )
}

export default Cart