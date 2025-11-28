import React , {useContext, useState} from 'react'
import { toast } from "react-toastify";
import {useNavigate} from 'react-router-dom'
import {CartContext} from './CartProvider'
import shoe from'../assets/img/Sports1.png'
import image2 from '../assets/img/Sports2.png'
import image3 from '../assets/img/NikeShoes1.png'
import image4 from '../assets/img/NikeShoes2.png'
import image5 from '../assets/img/Luxury1.png'
const Watch = () => {
  const navigate=useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("")
    const { addToCart } = useContext(CartContext);
    const products =[
    { id:1 , image:shoe ,price:240,price1:300 ,rating:3,  title: 'SportsShoe1', category: "sportsshoe",
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.Sunt in culpa qui officia deserunt.', reviews:24},
    { id:2 , image:image2 ,price:480 , price1:300, rating:1 ,  title: 'SportsShoe2', category: "sportsshoe",
    description: 'Aenean gravida dignissim finibus.Nullam ipsum diam, posuere vitae pharetra sed, commodo.', reviews:48},
    { id:3 , image:image3 ,price:360 , price1:300, rating:5 ,   title: 'NikeShoes1', category: "nike",
    description: 'Curabitur ac mi sit amet diam luctus porta. Phasellus pulvinar sagittis diam, et scelerisque.', reviews : 74},
    { id:4 , image:image4 ,price:240,price1:300 ,rating:3,  title: 'NikeShoes2',category: "nike",
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.Sunt in culpa qui officia deserunt.', reviews:24},
    { id:5 , image:image5,price:480 , price1:300, rating:1 ,  title: 'LuxuryShoe1', category: "luxury",
    description: 'Aenean gravida dignissim finibus.Nullam ipsum diam, posuere vitae pharetra sed, commodo.', reviews:48},
  ]
  const filteredProducts = products.filter((items)=>{
    const matchName =items.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category ? items.category === category:true;
    return matchName && matchCategory;
  }
);
  return (
    <>
       <h1 className="text-center shoe-title">Shoes</h1>
      <div className="container">
        <div className="row align-items-center">
           <input className="mx-2" type="search" name="" id="" value ={search} onChange={(e) => setSearch(e.target.value)} placeholder={`${products.length} products`}/>
    <div style={{ display: "flex", flexDirection: "column", gap: "15px", margin: "20px 0" }}
     onChange={(e) => setCategory(e.target.value)}
>
<div style={{
  display: "flex",
  flexDirection: "row",
  gap: "20px"
}}>
  <label style={{ fontSize: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
    <input
      type="radio"
      name="category"
      value=""
      defaultChecked
      style={{ width: "20px", height: "20px" }}
    />
    All
  </label>

  <label style={{ fontSize: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
    <input
      type="radio"
      name="category"
      value="sportsshoe"
      style={{ width: "20px", height: "20px", accentColor: "#ffffff" }}
    />
    Sports Shoe
  </label>
   <label style={{ fontSize: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
    <input
      type="radio"
      name="category"
      value="nike"
      style={{ width: "20px", height: "20px", accentColor: "#ff3d00" }}
    />
   Nike Shoe
  </label>

  <label style={{ fontSize: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
    <input
      type="radio"
      name="category"
      value="luxury"
      style={{ width: "20px", height: "20px", accentColor: "#ff3d00" }}
    />
    Luxury Shoe
  </label>
</div>
</div>
          {filteredProducts.map((items) => (
            <div key={items.id} className="col-lg-4 col-md-6 col-sm-12 text-center">
              <div className="product-card my-2">
                <img
                  src={items.image}
                  className="images img-fluid"
                  alt={items.title}
                  style={{ objectFit: 'contain', width: '250px', height: '300px' }}
                />
                
                <span className="rating d-flex justify-content-start">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < items.rating ? 'star filled' : 'star'}>
                      &#9733;
                    </span>
                  ))}
                  <p
                    className="mx-5 my-3 d-flex justify-content-end"
                    style={{ fontSize: '18px' }}
                  >
                    ${items.price}.00
                  </p>
                </span>
      
                <h3 className="my-2 mx-2 d-flex justify-content-start">{items.title}</h3>
                <p className="para align-items-start">{items.description}</p>
                <span className="text-muted d-flex justify-content-start mx-3">
                  Reviews ({items.reviews})
                </span>
                <span className="d-flex justify-content-end mx-2">
               <button
        className="btn btn-danger rounded-pill"
        onClick={() => {
          addToCart(items);
          toast.success("☠️ Item added to cart!", {
            position: "top-right",
            autoClose: 1500,
          });
        }}
      >
        Add to Cart
      </button>
                </span>
              </div>
            </div>
          ))}
        </div>
         <div>
      <button className=" my-2 btn btn-danger" onClick={() => navigate('/')}><h5>Back</h5></button>
      </div>
      </div>
      </>
  )
}

export default Watch
