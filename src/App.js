import Header from './Components/Header.js'
import {useState,useEffect} from 'react'
import Home from './Components/Home.js'
import Shop from './Components/Shop'
import About from './Components/About'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import Cart from './Components/Cart'
import Form from './Components/Form'
import CartProvider from './Components/CartProvider'
import Loading from './Components/Loading'
import Shoe from './Components/Shoe'
import Watch from './Components/Watch'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter,Routes,Route } from "react-router-dom";
function App() {

    const [loading, setLoading] = useState(true)
  useEffect(() => {
     setTimeout(() => {
       setLoading(false)
     },3000);
  },)
  return (
    <>
      {loading ? (<Loading />) : (
    <CartProvider>
   <BrowserRouter>
      <Header />
   <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='/shop' element={<Shop />}></Route>
    <Route path='/about' element={<About />}></Route>
    <Route path='/contact' element={<Contact />}></Route>
    <Route path='/cart' element={<Cart />}></Route>
    <Route path='/form' element={<Form />}></Route>
    <Route path='/shoe' element={<Shoe />}></Route>
    <Route path='/watch' element={<Watch />}></Route>
    </Routes>
    <Footer />
    </BrowserRouter>
    <ToastContainer />
    </CartProvider>
    )}
    </>
  );
}

export default App;
