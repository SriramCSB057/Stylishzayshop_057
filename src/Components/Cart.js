import React, { useContext } from 'react'
import { useNavigate} from 'react-router-dom'
import { CartContext } from './CartProvider'

const Cart = () => {
  
    const {cartItems,setCartItems,remove} = useContext(CartContext)
    const navigate = useNavigate();

    const incnt = (index) => {
      const updated = [...cartItems]
      updated[index].quantity = (updated[index].quantity || 1) +1;
      setCartItems(updated);
    };

    const decnt = (index) => {
      const updated = [...cartItems]

      if(updated[index].quantity > 1) {
        updated[index].quantity -=1;
        setCartItems(updated);
      }
    };

        const total = cartItems.reduce((acc,item) => acc + item.price * (item.quantity || 1),0)
        const gst = 18;
        const gstt = total *(18/100);
         const gtotal = total +gstt;
  return (
    <>
      <div className='container'>
       {cartItems.length === 0 ? (
  <>
    <h1 className='text-danger text-center my-3'>Cart Page is Empty</h1>
      <button onClick={() => navigate('/shop')} 
            className=" mx-auto  btn btn-warning d-flex align-items-center shoe-title"
          >
            Shop Now
          </button>
  </>
)  : (
  <>
            <div className="row mx-auto my-3">{
                cartItems.map((item, index)=>(
                    <div className='card col-lg-6 mx-2 my-1 ' key={item.id}>
                        <img src={item.image} alt="" width="300px" className='mx-auto my-5' />
                        <h3 className='mx-auto'>{item.name}</h3>
                        <p className='mx-auto'>{item.price}</p>
                        <p className = "mx-auto"> QTY : {item.quantity || 1} </p>
                        <div class="d-flex justify-content-center">

                        <button onClick={() => incnt(index)} className = "btn btn-warning px-3 mx-2  ">+</button>
                        <button onClick={() => decnt(index)}className = "btn btn-info px-3 mx-2 ">-</button>
                        </div>
                         <button
                onClick={() => remove(index)}  
                className="rem btn btn-success mx-auto my-5"  style={{ width: "150px" }}
              >
                Remove
              </button>
              </div>
                ))
                
                }</div>
              <div class="d-flex justify-content-end">
                <div class="row my-5">
                <div class=" col-md-8 col-sm-7 col-lg-6">
                 <h4 className=' text-center'> Total : {total} </h4>
                 <h4 className=' text-center'> GST : {gst}%</h4>
                 <p className='text-center'>-----------------------</p>
   <h1 className='text-warning text-center'>Grand Total : {gtotal}</h1>
   </div>
   </div>
   </div>
   </>
        )}
      </div>
    </>
  )
}

export default Cart
