import React from 'react';
import ReactDOM from 'react-dom/client';
import{BrowserRouter,Routes,Route} from "react-router-dom";
import './index.css';
import HomePage from './Landing Page/Home/HomePage';
import Signup from './Landing Page/Signup/Signup';
import AboutPage from './Landing Page/About/AboutPage';
import ProductsPage from './Landing Page/Products/ProductsPage';
import PricingPage from './Landing Page/Pricing/PricingPage';
import SupportPage from './Landing Page/Support/SupportPage';
import NotFound from './Landing Page/NotFound';
import Navbar from './Landing Page/Navbar';
import Footer from './Landing Page/Footer';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
 <Navbar/>
 <Routes>
  <Route path="/" element={<HomePage/>}></Route>
    <Route path="/Signup" element={<Signup/>}></Route>
      <Route path="/About" element={<AboutPage/>}></Route>
        <Route path="/Products" element={<ProductsPage/>}></Route>
           <Route path="/Pricing" element={<PricingPage/>}></Route>
          <Route path="/Support" element={<SupportPage/>}></Route>
           <Route path="*" element={<NotFound/>}></Route>
 </Routes>
 <Footer/>
 </BrowserRouter>
);
