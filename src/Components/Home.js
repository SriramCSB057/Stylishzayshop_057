import React, {useContext} from 'react'
import { toast } from "react-toastify";
import { useNavigate} from 'react-router-dom'
import { Link} from "react-router-dom";
import {Carousel} from "react-bootstrap";
import {CartContext} from './CartProvider'
import './Style.css'
import image from '../assets/img/banner_img_01.jpg'
import image2 from '../assets/img/banner_img_02.jpg'
import image3 from '../assets/img/banner_img_03.jpg'
import image4 from '../assets/img/category_img_01.jpg'
import image5 from '../assets/img/category_img_02.jpg'
// import image6 from '../assets/img/category_img_03.jpg'
 import flashlight from '../assets/img/feature_prod_01.jpg';
import watch from '../assets/img/feature_prod_02.jpg';
import camera from '../assets/img/feature_prod_03.jpg';
const Home = () => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const products =[
    { id:1 , image:flashlight ,price:240,price1:300 ,rating:3,  title: 'Gym Weight',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.Sunt in culpa qui officia deserunt.', reviews:24},
    { id:2 , image:watch ,price:480 , price1:300, rating:1 ,  title: 'Watches Luxury',
    description: 'Aenean gravida dignissim finibus.Nullam ipsum diam, posuere vitae pharetra sed, commodo.', reviews:48},
    { id: 3, image:camera ,price:360 , price1:300, rating:5 ,   title: 'Camera',
    description: 'Curabitur ac mi sit amet diam luctus porta. Phasellus pulvinar sagittis diam, et scelerisque.', reviews : 74}
  ]
  return (
    <>
      <section className="banner">
        <div className="container">
          <Carousel indicators={true} controls={false} interval={500}>
            <Carousel.Item>
          <div className="row align-items-center">
              {/* Image Column */}
              <div className="col-lg-6 col-md-6 col-sm-12">
                <h1  style={{color : "lightgreen", fontWeight : "700", fontsize: "50px",  marginBottom: "10px"}}>Zay <span className="text-center  mx-1 my-5" style={{color : "lightgreen"}} >  eCommerce</span> </h1>
                 <h4>Tiny and Perfect eCommerce Template</h4>
                 <p className='text-dark'>
                Zay Shop is an eCommerce HTML5 CSS template with latest version of Bootstrap 5.
                    This template is 100% free provided by <Link to='https://templatemo.com/'style={{color : "lightgreen"}} >TemplateMo</Link> Image credits go to <Link to='https://stories.freepik.com/'style={{color : "lightgreen"}} >Freepik Stories</Link>, <Link to='https://unsplash.com/'style={{color : "lightgreen"}} >Unsplash </Link>and <Link to='https://icons8.com/'style={{color : "lightgreen"}} >Icons 8</Link>.
                </p>
              </div>
              {/* Text Column */}
              <div className="col-lg-6 col-md-6 col-sm-12">
                  <img src={image} alt="sliderimage" className="img-fluid" />
              </div>
            </div>
          </Carousel.Item>
            <Carousel.Item>
          <div className="row align-items-center">
              {/* Image Column */}
              <div className="col-lg-6 mx-auto">
                    <h1 className="mx-1" >Proident occaecat</h1>
                 <h4>Aliquip ex ea commodo consequat</h4>
                 <p className='text-dark'>
              You are permitted to use this Zay CSS template for your commercial websites. You are <b>not permitted </b> to re-distribute the template ZIP file in any kind of template collection websites.
                </p>
              </div>
              {/* Text Column */}
              <div className="col-lg-6 col-md-6 col-sm-12">
                  <img src={image2} alt="sliderimage" className="img-fluid" />
              </div>
            </div>
          </Carousel.Item>
            <Carousel.Item>
          <div className="row align-items-center">
              {/* Image Column */}
              <div className="col-lg-6 col-md-6 col-sm-12">
                  <h1>Repr in voluptate</h1>
                 <h4>Ullamco laboris nisi ut</h4>
                 <p className='text-dark'>
              We bring you 100% free CSS templates for your websites. If you wish to support TemplateMo, please make a small contribution via PayPal or tell your friends about our website. Thank you.
              </p>
              </div>
              {/* Text Column */}
              <div className="col-lg-6 col-md-6 col-sm-12">
                  <img src={image3} alt="sliderimage" className="img-fluid" />
              </div>
            </div>
          </Carousel.Item>
          </Carousel>
        </div>
      </section>

      <section className="banner1 my-5">
        <div className="container">
          <h2 className="text-center my-2 p">  Categories of Month
          </h2>
          <p className="text-center ">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt<br /> mollit anim id est laborum.</p>
        <div className="row align-items-center">
  <div className="col-lg-6  text-center">
    <img src={image4} alt="" className="image"onClick={() => navigate('/watch')}/>
    <br />
    <h5 className="my-2" >Watches</h5>
  </div>
  <div className="col-lg-6 text-center">
    <img src={image5} alt="" className="image  "  onClick={() => navigate('/shoe')}/>
    <br />
     <h5 className="my-2" >Shoes</h5>
  </div>
  {/* <div className="col-md-4  text-center">
    <img src={image6} alt="" className="image " onClick={() => navigate('/shop')}/>
    <br />
     <h5 className="my-2" >Glasses</h5>
        <button className=" my-1 btn btn-danger">Shop Now</button>
  </div> */}
</div>
</div>
      </section>

       <section className="bg-light" >
        <h2 className="text-center my-5">Featured Product</h2>
        <p className="text-center mb-4">
       Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.<br /> Excepteur sint occaecat cupidatat non proident.
        </p>
<div className="container">
  <div className="row align-items-center">
    {products.map((items) => (
      <div key={items.id} className=" col-md-4 text-center">
        <div className="product-card my-2">
          <img
            src={items.image}
            className="images img-fluid"
            alt={items.title}
            style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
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
</div>
        </section>
    </>
  )
}

export default Home
