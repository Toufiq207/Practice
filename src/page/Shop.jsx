
import React, { useState } from 'react'
import Container from '../component/Container'
import Heading from '../component/Heading'
import Flex from "../component/Flex"
import { Link } from 'react-router-dom'
import data from '../data'
import Cart from '../component/Cart'
import Image from '../component/Image'
import Pageiconone from '../assets/pageiconone.png'
import Pageicotwo from '../assets/pageicontwo.png'
const Shop = () => {
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 12
  const totalPages = Math.ceil(data.length / itemsPerPage)

  const lastIndex = currentPage * itemsPerPage
  const firstIndex = lastIndex - itemsPerPage

  const currentItems = data.slice(firstIndex, lastIndex)

  return (
    <section>
      <Container>

        <Heading text="Shop" />

        {/* Breadcrumb */}
        {/* <p><Link to="/">Home</Link> &gt; Shop</p> */}

        <Flex className="flex-wrap">

          <div className="w-3/12">
            Shop by Category
          </div>

          <div className="w-9/12">

{/* Product Top Icons */}

            {/* Products */}
            <Flex className="flex-wrap gap-x-[45px]">

              {currentItems.map((item) => (
                <Cart
                  key={item.id}
                  title={item.title}
                  price={item.price}
                  img={item.image}
                />
              ))}

            </Flex>
            <Flex className="justify-between">
              <Flex className="justify-end items-center gap-x-4 mb-6">
  <Image className="w-[40px] cursor-pointer" src={Pageiconone} />
  <Image className="w-[40px] cursor-pointer" src={Pageicotwo} />
</Flex>

<Flex className="gap-x-4">

  <Flex className="items-center gap-x-[14px]">
    <p>Sort by:</p>

    <select className="border border-primary py-2 px-5 outline-none">
      <option>Red</option>
      <option>Blue</option>
      <option>Green</option>
    </select>
  </Flex>

  <Flex className="items-center gap-x-[14px]">
    <p>Show:</p>

    <select className="border border-primary py-2 px-5 outline-none">
      <option>6</option>
      <option>12</option>
      <option>24</option>
      <option>36</option>
    </select>
  </Flex>

</Flex>
            </Flex>


            {/* Pagination */}
           {/* Pagination */}
<div className="flex flex-wrap justify-between items-center gap-4 mt-8 mb-8">

  {/* Page Buttons - Left Side */}
  <div className="flex flex-wrap justify-center items-center gap-2">

    <button
      onClick={() => setCurrentPage(prev => prev - 1)}
      disabled={currentPage === 1}
      className="px-4 py-2 border rounded disabled:opacity-40"
    >
      Previous
    </button>

    {Array.from({ length: totalPages }, (_, index) => (
      <button
        key={index}
        onClick={() => setCurrentPage(index + 1)}
        className={`px-4 py-2 border rounded ${
          currentPage === index + 1
            ? 'bg-black text-white'
            : 'bg-white text-black'
        }`}
      >
        {index + 1}
      </button>
    ))}

    <button
      onClick={() => setCurrentPage(prev => prev + 1)}
      disabled={currentPage === totalPages}
      className="px-4 py-2 border rounded disabled:opacity-40"
    >
      Next
    </button>

  </div>

  {/* Product Count - Right Side */}
  <h1 className="text-sm text-gray-600">
    Products from {firstIndex + 1} to {Math.min(lastIndex, data.length)} of {data.length}
  </h1>

</div>

          </div>

        </Flex>
      </Container>
    </section>
  )
}

export default Shop
