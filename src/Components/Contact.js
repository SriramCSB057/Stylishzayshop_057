import React from "react";
 import {MapContainer, TileLayer , Marker , Popup} from 'react-leaflet';
 import L from "leaflet"
 import "leaflet/dist/leaflet.css";
 
 const locationIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [30,30],
  iconAnchor: [15,30],
  popupAnchor: [0,-30],
 });
const Contact = () => {
  return (
    <>
    <section class="brand-section">
    <div className="container">
 <div class="row align-items-center">
      <h1 className="text-center my-5"> Contact page</h1>
      <p className="text-center">Proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem <br /> ipsum dolor sit amet.</p>
    </div>


    <div className="row mx-auto my-3">
      <MapContainer
       center={ [9.9194,  78.1197 ]}
       zoom={13}
        style={{ height: "400px", width: "300", borderRadius: "10px" }}
        >
           <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={[9.9194,  78.1197 ]} icon={locationIcon}>
              <Popup>We are located here!</Popup>
            </Marker>
          </MapContainer>
    </div>
    </div>
    </section>

    <section className="my-3">
      <div class="container">
        <div class="row ">

          <form action="">
            <label for="" className="m-0"> Name
              <br />
              <input type="search" name="" id="" placeholder="Name" className="form-control mx-2" style={{width : "200px"}}/>
            </label>
            <label for=""  className="m-0"> Email
              <br />
              <input type="email" name="" id="" placeholder="Email" className="form-control" style={{width : "200px"}}/>
            </label>

            <br />
              <label for=""  className="m-0"> Subject
              <br />
              <input type="name" name="" id="" placeholder="Subject" className="form-control" style={{width : "200px"}}/>
            </label>

            <br />
            <label >Message</label>
<textarea id="message" name="message" rows="6" class="form-control" placeholder="Message"></textarea>
<div className="d-flex justify-content-end">
            <button type = "submit" className="btn btn-danger my-1 badge">Let's talk</button>
          </div>
          </form>
        </div>
      </div>
    </section>
    </>
  )
}

export default Contact
