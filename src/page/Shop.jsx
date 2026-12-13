
import React, { useState } from 'react'
import Container from '../component/Container'
import Heading from '../component/Heading'
import Flex from "../component/Flex"
import data from '../data'
import Cart from '../component/Cart'
import Image from '../component/Image'

import Pageiconone from '../assets/pageiconone.png'
import Pageicotwo from '../assets/pageicontwo.png'

const Shop = () => {

  const [currentPage, setCurrentPage] = useState(1)

  // Pagination Settings
  const itemsPerPage = 12
  const totalPages = Math.ceil(data.length / itemsPerPage)

  const lastIndex = currentPage * itemsPerPage
  const firstIndex = lastIndex - itemsPerPage

  // Current Page Products
  const currentItems = data.slice(firstIndex, lastIndex)

  // Page Change Function
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  return (
    <section className="py-10">
      <Container>

        <Heading text="Shop" />

        <Flex className="flex-wrap">

          {/* Sidebar */}
          <div className="w-full md:w-3/12">
            Shop by Category
          </div>

          {/* Product Section */}
          <div className="w-full md:w-9/12">

            {/* Top Toolbar */}
            <Flex className="justify-between items-center flex-wrap gap-4 mb-8">

              {/* Page Icons */}
              <Flex className="items-center gap-x-4">
                <Image
                  className="w-[40px] cursor-pointer"
                  src={Pageiconone}
                />

                <Image
                  className="w-[40px] cursor-pointer"
                  src={Pageicotwo}
                />
              </Flex>

              {/* Sorting Options */}
              <Flex className="flex-wrap gap-4">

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

            {/* Products */}
            <Flex className="flex-wrap gap-x-[45px] gap-y-8">

              {currentItems.map((item) => (
                <Cart
                  key={item.id}
                  title={item.title}
                  price={item.price}
                  img={item.image}
                />
              ))}

            </Flex>

            {/* Pagination */}
            <div className="flex flex-wrap justify-between items-center gap-4 mt-10 mb-8">

              {/* Pagination Buttons */}
              <div className="flex flex-wrap items-center gap-2">

                {/* Previous */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-primary rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-black hover:text-white transition"
                >
                  Previous
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => handlePageChange(index + 1)}
                    className={`px-4 py-2 border border-primary rounded transition ${
                      currentPage === index + 1
                        ? 'bg-black text-white'
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                {/* Next */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-primary rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-black hover:text-white transition"
                >
                  Next
                </button>

              </div>

              {/* Product Count */}
              <p className="text-sm text-gray-600">
                Products from {data.length === 0 ? 0 : firstIndex + 1} to {Math.min(lastIndex, data.length)} of {data.length}
              </p>

            </div>

          </div>

        </Flex>
      </Container>
    </section>
  )
}

export default Shop
