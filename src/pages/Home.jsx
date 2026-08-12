import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
function Home(){
    return(
        
        <div className="w-full ">
            <Navbar/>
            <Hero/>
            <Footer/>
            
            {/* <Link to="/">Home</Link> 
        <Link to="/dashboard">Dashboard</Link> */}

        </div>
    )
}

export default Home