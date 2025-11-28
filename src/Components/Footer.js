import React from 'react'
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <>
       <footer className=" text-light pt-5 pb-4 mt-2" style={{backgroundColor: "#212934"}}>
      <div className="container">
        <div className="row ">
          <div class="col-md-4">
            <h3 style={{color: "#6cbe7c"}}>Zay Shop</h3>
            <hr />
              <ul className="ficon">
                <li style={{fontSize: "22px"}}> <i className="bi bi-geo-alt-fill mx-2"></i> 123 Consectetur at ligula 10660</li>
                <li style={{fontSize: "22px"}}><i className=" itt bi bi-telephone-fill mx-2 "> </i>  010-020-0340 </li>
                <li style={{fontSize: "22px"}}> <i className=" bi bi-envelope-fill mx-2"> </i> info@company.com </li>
              </ul>
            </div>

             <div class="col-md-4">
            <h3>Products</h3>
            <hr />
              <ul className="ficon">
              <li><h5>Luxury Shoes</h5></li>
             <li><h5>Sports Shoes</h5></li>
             <li><h5>Men shoes</h5></li>
             <li><h5>Luxury Watches</h5></li>
             <li><h5>Sports Watches</h5></li>
              </ul>
              </div>


               <div class="col-md-4">
            <h3>Further Info</h3>
            <hr />
              <ul className="fiicon">
                <li><Link to='/'><h5>Home</h5></Link></li>
             <li> <Link to='/about'><h5>About Us</h5></Link></li>
             <li><Link to='/shop'><h5>Shop</h5></Link></li>
             <li> <h5>FAQs</h5></li>
             <li><Link to='/contact'><h5>Contact & Location</h5></Link></li>
              </ul>
              </div>
              </div>
              </div>
  <hr />
             <div className="container">
              <div className="row m-0">
                <div class="col-sm-3 icon">
                  <a href="https://facebook.com"><i className="bi bi-facebook facebook-icon"></i></a>
                  <a href="https://instagram.com"> <i className="bi bi-instagram instagram-icon "></i></a>
                   <a href="https://twitter.com"><i className="bi bi-twitter twitter-icon "></i></a>
                   <a href="https://linkedin.com"><i className="bi bi-linkedin linkedin-icon "></i></a>
                </div>
              <span className="d-flex justify-content-end my-2">
                <label for="" className="mx-2">Email</label>
                <input type="email" name="" id="" className="mx-2"/>
                 <button className="btn btn-danger badge badge-primary">Subscribe</button>
              </span>
              </div>
</div>
              <hr />
                <div className="row m-0">
                  <h5>CopyRights <span>&copy;</span> 2025 Zay Shop | Designed by <a href="https://templatemo.com" className="text-light">TemplateMo </a></h5>
                </div>
            </footer>
    </>
  )
}

export default Footer
