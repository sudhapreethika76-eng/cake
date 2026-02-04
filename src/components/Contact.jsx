import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';








function Contact()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'lightblue'}}

>
  <div className="container-fluid">
  
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "10px" }}
      />
      BAKENEST
    </Link>

  

  

    <button
      className="navbar-toggler bg-white mx-1"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

  
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-1">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-1">
          <Link to="/products" className="nav-link text-white d-flex align-items-center">Flavours</Link>
        </li>
        
       <li className="nav-item mx-1">
                 <Link to="/about" className="nav-link text-white d-flex align-items-center">About us</Link>
               </li>
        <li className="nav-item mx-1">
                         <Link to="/contact" className="nav-link text-white d-flex align-items-center">Contact us</Link>
                       </li>

      </ul>
    </div>
  </div>
</nav>


    



<section className="py-5">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">

        <h2 className="text-center mb-4">Get in Touch
</h2>
        <p className="text-center text-muted mb-4">We’re here to make your celebrations sweeter
        </p>

        <form>
        
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>


          <div className="mb-3">
            <label className="form-label">cake varieties</label>
            <select className="form-select">
              <option selected>Choose your cake</option>
              <option>Red velvet</option>
              <option>Milky magic</option>
              <option>Cup cakes</option>
              <option>Other</option>
            </select>
          </div>

    
          

        
          <div className="text-center">
            <button type="submit" class="btn btn-dark px-5">
              Order now
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>
  </section>






           
      




    <footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> Sweet moments start with our freshly baked cakes. 
            </p>
        </div>

        <div className="footer-col">
            <h4>Our products</h4>
            <ul>
                <li><a href="#">Birthday cakes</a></li>
                <li><a href="#">Eggless cakes</a></li>
                <li><a href="#">Cupcakes</a></li>
                <li><a href="#">Designer cakes</a></li>
                
                
                </ul>
                </div>


                <div className="footer-col">
            <h4>Working hours</h4>
            <ul>
                <li><a href="#">Monday to Friday</a></li>
                <li><a href="#"> 10:00AM-8.00AM</a></li>
        
                
            </ul>
                </div>


 


<div className="footer-col">
            <h4>Contact info</h4>
            
           <p>Email:📧bake@gmail.com</p>
            <p>Phone📞:8567100133</p>
             <p>Instagram</p>
        </div>


    </div>
</footer> 
              
    
  
      

        

    

</>
    );
}

export default Contact;








    


     

    
   
