import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import image2 from '../assets/images/pimg1.avif';
import image3 from '../assets/images/pimg2.jpg';
import image4 from '../assets/images/pimg3.avif';
import image5 from '../assets/images/pimg4.avif';

import image6 from '../assets/images/pimg5.jpg';
import image7 from '../assets/images/pimg6.avif';

import image8 from '../assets/images/cimg1.jpg';
import image9 from '../assets/images/cimg2.jpg';

import image10 from '../assets/images/eimg1.jpg';
import image11 from '../assets/images/eimg2.jpg';

import image12 from '../assets/images/kimg1.jpg';
import image13 from '../assets/images/kimg2.avif';





function Products()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'lightblue' }}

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




    
<section className="categories">
  <h4>OUR BAKES</h4>
  <h5>Weekly deliveries. Four times a month. Starting @ Rs 1750/month</h5>

  <div className="category-grid">

    <div className="card">
      <img src={image2} className="img-fluid rounded circle" alt="flower"/>
      
      <p>CHOCO BLISS</p>

      <p class="text-muted small">
    Rich and moist chocolate sponge layered with smooth, creamy chocolate for a classic  taste. 🍫🍰

      </p>

      <div class="mb-2">
      <span class="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
<h6 class="fw-bold">₹699</h6>
    </div>


    <div className="card">
      <img src={image3} className="img-fluid rounded circle" alt="flower"/>
      
      <p>STRAWBERRY CLOUD</p>
      <p class="text-muted small">
        Soft and fluffy strawberry cake layered with fresh cream  tasty and real strawberry flavour. 🍓🍰
      </p>

      <div class="mb-2">
      <span class="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
       <h6 class="fw-bold">₹799</h6>
    </div>

    <div className="card">
      <img src={image4} className="img-fluid rounded circle" alt="flower"/>
      
      <p>MILKY MAGIC</p>
      <p class="text-muted small">
        Soft vanilla sponge layered with rich milky cream for a smooth, melt-in-the-mouth taste. 🍰🥛

      </p>

      <div class="mb-2">
    <span class="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
         <h6 class="fw-bold">₹899</h6>
    </div>

    
    <div className="card">
      <img src={image5} className="img-fluid rounded circle" alt="flower"/>
      
      <p>RED VELVET</p>
      <p class="text-muted small">
        Soft red velvet sponge layered with smooth cream cheese frosting for a rich, velvety taste. 🍰❤️

      </p>

      <div class="mb-2">
      <span class="badge bg-warning text-dark">⭐ Bestseller</span>
      </div>
     <h6 class="fw-bold">₹799</h6>
    </div>

    </div>
</section>
        
        


        
        


    
<h4>Cake Categories</h4>
<h6 className="text-color:sucess;">Designed for every taste and occasion.</h6>
      

      
    
  <section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">DESIGNER CAKES</h5>
 

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image6} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image7} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    </div>
  
</section>




<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">SWEET BITES</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image8} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image9} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    
</div>
  </section>






<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">EGGLESS CAKE</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image10} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image11} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    

  </div>
  </section>


<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">KIDS CAKE</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image12} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image13} className="img-fluid rounded" alt="Instagram 2"/>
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

export default Products;








    


     




    


     
    
          
  