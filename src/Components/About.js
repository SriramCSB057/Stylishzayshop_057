import React from 'react'
import image from '../assets/img/about-hero.svg'
import image1 from '../assets/img/brand_01.png'
import image2 from '../assets/img/brand_02.png'
import image3 from '../assets/img/brand_03.png'
import image4 from '../assets/img/brand_04.png'
import { FaTruck, FaArrowRightArrowLeft } from "react-icons/fa6";
import { FaPercent } from "react-icons/fa";
import { IoMdPerson } from "react-icons/io";
import Marquee from "react-fast-marquee";

const About = () => {
  return (
    <>
      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6 col-sm-12 my-5">
              <h1 className="text-light">About Us</h1>
              <p className='text-light paragraph'>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12">
              <img src={image} alt="About" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-light">
        <div className="container">
          <div className="row my-4 py-3">
            <h1 className="text-center">Our Services</h1>
            <p className="mx-auto text-center">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet.
            </p>

            <div className="col-sm-3">
              <div className="box mx-auto my-5 text-center">
                <FaTruck style={{ fontSize: "60px" }} className="i mx-auto my-3 text-center" />
                <h4>Delivery Services</h4>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="box mx-auto my-5 text-center">
                <FaArrowRightArrowLeft style={{ fontSize: "60px" }} className="i mx-auto my-3 text-center" />
                <h4>Shipping & Return</h4>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="box mx-auto my-5 text-center">
                <FaPercent style={{ fontSize: "60px" }} className="i mx-auto my-3 text-center" />
                <h5>Promotion</h5>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="box mx-2 my-5 text-center">
                <IoMdPerson style={{ fontSize: "60px" }} className="i mx-auto my-3 text-center" />
                <h4>24 Hours Service</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="brand-section">
        <div className="container">
          <div className="row my-4 py-3">
            <h1 className="text-center">Our Brands</h1>
            <p className="mx-auto text-center">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet.
            </p>
          </div>

          {/* React Fast Marquee */}
          <Marquee pauseOnHover={true} speed={40} gradient={false}>
            <img src={image1} width="70" className="mx-5" alt="Brand 1" />
            <img src={image2} width="70" className="mx-5" alt="Brand 2" />
            <img src={image3} width="70" className="mx-5" alt="Brand 3" />
            <img src={image4} width="70" className="mx-5" alt="Brand 4" />
            <img src={image1} width="70" className="mx-5" alt="Brand 1" />
            <img src={image2} width="70" className="mx-5" alt="Brand 2" />
            <img src={image3} width="70" className="mx-5" alt="Brand 3" />
            <img src={image4} width="70" className="mx-5" alt="Brand 4" />
          </Marquee>
        </div>
      </section>
    </>
  )
}

export default About
