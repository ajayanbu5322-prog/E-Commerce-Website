import React from 'react'
import TodoApp from './Components/TodoApp'
import Home from './Components/Home'
import Login from './Components/Login'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import Product from './Components/Product'
import SignUp from './Components/SignUp'
import ProductList from './Components/ProductList'
import ProductDetails from './Components/ProductDetails'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NavBar from './Components/Navbar'
import NotFound from './Components/NotFound'
import NewProduct from './Components/NewProduct'
import UpdateProduct from './Components/UpdateProduct'
import WishList from './Components/WishList'

if( ! localStorage.getItem("cart") ){
  localStorage.setItem( "cart",JSON.stringify([]) )

}

const App = () => {
  let user="Ajay"
  return (
    <div>
      
      <Router>
        <NavBar/>
        <Routes>
          <Route path='/' element={ <Home/> } />
          <Route path='/products' element={ <Product/> }>
            <Route index element={<ProductList/>} />
            <Route path='list' element={<ProductList/>} />
            <Route path='details' element={<ProductDetails/>} />
          </Route>
          <Route path='/login/:newUser' element={ <Login/> } />
          <Route path='/Sign-up' element={ <SignUp/> } />
          <Route path='/todo' element={ <TodoApp/> } />
          <Route path='/newProduct' element={ <NewProduct/> } />
          <Route path='/update/:id' element={ <UpdateProduct/> } />
          <Route path='/wishlist' element={ <WishList/> } />
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App