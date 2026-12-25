import React, { useState } from 'react'
import Container from '../component/Container'
import Flex from '../component/Flex'
import Image from '../component/Image'
import Bar from '../assets/sidebar.png'
import { IoSearchSharp } from "react-icons/io5";
import { FaShoppingCart, FaUser } from 'react-icons/fa'
import { IoMdArrowDropdown } from 'react-icons/io'
import { ImCross } from 'react-icons/im'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, incrementQuantity } from '../features/addtocart/addtocrtSlice'


const Sidebar = () => {
    const [showCart, setShowCart] = useState(false)

    const dispatch=useDispatch()
    const data = useSelector((state)=>state.addtocrt.value)
    
    const handleshowCart = () => {
    setShowCart(!showCart)
    }
    const handleIncrement = (item) =>{
        dispatch(incrementQuantity(item))
    }
    const handleDecrement = (item) => {
         dispatch(decrementQuantity(item))
    }
    return (
        <div className='bg-[#F5F5F3] py-6'>
            <Container>
                <Flex className='items-center'>
                    <div className='w-4/12  '>
                        <Flex className='gap-x-[10px] items-center'>
                            <Image src={Bar} />
                            <p className='text-sm text-secondary font-normal font-dm'>Shop by Category</p>
                        </Flex>

                    </div>
                    <div className='w-8/12 relative'>
                        <input className='bg-white py-4 pl-6 pr-16 w-full placeholder:text-[#C4C4C4]' type="text" placeholder='Search Products....' />
                        <IoSearchSharp className='absolute top-1/2 -translate-y-1/2 right-6' />
                    </div>
                    <div className='w-4/12 '>
                        <Flex className='justify-end'>
                            <FaUser />
                            <IoMdArrowDropdown className='mr-10 ml-2.5' />
                            <FaShoppingCart onClick={handleshowCart} />
                        </Flex>
                        {
                            showCart &&
                            <div className="w-1/3 h-screen bg-primary absolute top-0 right-0 z-50">
                                <ImCross onClick={handleshowCart} />
                                 <ul className="flex justify-between items-center px-5 py-3 border border-black">
                                    <li>Product:</li>
                                    <li>Price:</li>
                                    <li>Quantity:</li>
                                    <li>SubTotal:</li>
                                </ul>
                                
                                    {
                                        data.map((item, index) => (

                                            <ul className="flex justify-between items-center px-5 py-3 border border-black cursor-pointer">

                                                 <li key={index}>{item.name}</li>
                                               
                                                
                                                 <li key={index}>{item.price}</li>
                                                 <li className='border border-black py-2 px-8 flex gap-x-3' key={index}>
                                                    <span onClick={()=>handleDecrement(item)}>
                                                        -
                                                    </span>
                                                    <span>{item.quantity}</span>
                                                    <span onClick={()=>handleIncrement(item)}>
                                                        +
                                                    </span>
                                                 </li>
                                                 <li key={index}>{item.quantity * item.price}</li>
                                            </ul>
                                           
                                        ))
                                    }
                                
                            </div>

                        }
                    </div>
                </Flex>
            </Container>
        </div>
    )
}

export default Sidebar