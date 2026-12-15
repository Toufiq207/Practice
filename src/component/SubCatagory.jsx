import React from 'react'
import Flex from './Flex'
import { FaPlus } from 'react-icons/fa6'

const SubCatagory = ({text}) => {
  return (
   <Flex className='pl-6 items-center justify-between py-5 border-b border-[#F0F0F0]'>
                <p className="text-base text-red-500 font-dm font-normal">{text}</p>
                <FaPlus className="text-base text-red-500 font-dm font-normal" />
          </Flex>
  )
}

export default SubCatagory