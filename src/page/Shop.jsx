
import React, { useState } from 'react'
import Container from '../component/Container'
import Heading from '../component/Heading'
import Flex from "../component/Flex"
import { Link } from 'react-router-dom'
import data from '../data'
import Cart from '../component/Cart'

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

            {/* Pagination */}
            <div className="flex flex-wrap justify-center items-center gap-2 mt-8 mb-8">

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

          </div>

        </Flex>
      </Container>
    </section>
  )
}

export default Shop
