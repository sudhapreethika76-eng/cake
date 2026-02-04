import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon1.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/caimg1.jpg';
import image2 from '../assets/images/caimg2.avif';




function Home()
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


<h4 className="mt-4">FRESH CAKE FOR EVERY CELEBRATION</h4>


      
<div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={image1} className="d-block w-100" alt="cake"/>
    </div>
    <div className="carousel-item">
      <img src={image2} className="d-block w-100" alt="cake"/>
    </div>
  
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>



<div className="mt-4">
<p>We create delicious cakes that make every moment special. From birthdays to weddings, our cakes are freshly baked, beautifully designed, and made to bring smiles. Choose from a wide range of flavours, eggless options, and custom designs made just for you.</p>
</div>
    <div className="text-center">
            <button type="submit" class="btn btn-light px-5">
              Customize your cake🛒
            </button>
            </div>

      
     <div className="mt-3">    
      <h5>Baked fresh every day with premium ingredients and lots of love.</h5>

<h6>🎂100% Eggless Cakes</h6>
<h6>🔥Freshly Baked Daily</h6>
<h6>🎨Custom Cake Designs</h6>
<h6>🚚On-Time Delivery</h6>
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

export default Home;








    


     