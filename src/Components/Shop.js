import React from 'react'
import { useNavigate} from 'react-router-dom'
import image4 from '../assets/img/category_img_01.jpg'
import image5 from '../assets/img/category_img_02.jpg'
const Shop = () => {
   const navigate = useNavigate();
  return (
  <>
    <div>
      <h1 className="text-center">Welcome to my Shop</h1>

      <p className="text-center"> We have Listed a Accessories for Mens </p>
      <div className="container">
        <div class="row mx-auto">
       <div className="col-lg-6  text-center">
    <img src={image4} alt="" className="image"onClick={() => navigate('/watch')}/>
    <br />
    <h5 className="my-2" >Watches</h5>
    <button className="my-1 btn btn-danger"  >Shop Now</button>
  </div>
  <div className="col-lg-6  text-center">
    <img src={image5} alt="" className="image  "  onClick={() => navigate('/shoe')}/>
    <br />
     <h5 className="my-2" >Shoes</h5>
        <button className=" my-1 btn btn-danger">Shop Now</button>
  </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default Shop
