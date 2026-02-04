import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/caimg3.jpg';






function About()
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


<section className="nature-section">
  <div class="nature-container">


    <div className="nature-image">
      <img src={ image1} alt="cake"/>
    </div>

    
    <div className="nature-content">
      <h2>Baked with Love💖</h2>
      <p><p>
  We bake fresh, delicious cakes using quality ingredients to make every celebration sweeter. From simple birthdays to grand weddings, we craft cakes with care and creativity.
</p></p>
      
      <button>visit our shop</button>
    </div>

  </div>
</section>


      
           <div className="container my-4">
  <h4 className="text-center mb-4">
    Why Customers Love Us</h4>

  <div className="row justify-content-center">

    <div className="col-12 col-md-4 d-flex justify-content-center mb-3">
      <div className="card text-center">
        <div className="card-body">
          <i className="fa-solid fa-palette fa-2x text-primary mb-2"></i>
          <h5 className="card-title">🌱Quality & Ingredients</h5>
          <p className="card-text">
            We use high-quality ingredients and follow hygiene standards to deliver cakes that are safe, fresh, and delicious.
          </p>
        </div>
      </div>
    </div>

    <div className="col-12 col-md-4 d-flex justify-content-center mb-3">
      <div className="card text-center" >
        <div className="card-body">
          <i className="fa-solid fa-shield-halved fa-2x text-secondary mb-2"></i>
          <h5 className="card-title">🎉For Every Occasion</h5>
          <p className="card-text">
            From birthdays to weddings, we bake cakes that make every moment memorable.
          </p>
        </div>
      </div>
    </div>

    <div className="col-12 col-md-4 d-flex justify-content-center mb-3">
      <div className="card text-center" >
        <div className="card-body">
          <i className="fa-solid fa-star fa-2x text-warning mb-2"></i>
          <h5 className="card-title"> 🧁Our Baking Process</h5>
          <p className="card-text">
            Each cake is prepared with care, from selecting ingredients to final decoration, ensuring freshness and great taste in every bite.
          </p>
        </div>
      </div>
    </div>
</div>
</div>




      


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

export default About;








    


     





    

    
   
