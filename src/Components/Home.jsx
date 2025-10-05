import React from 'react'
import useFetch from './Custom Hook/useFetch'

const Home = () => {

  let {products} = useFetch("https://fakestoreapi.com/products")
  return (
    <div>Home - Total Products = {products.length}</div>
  )
}

export default Home