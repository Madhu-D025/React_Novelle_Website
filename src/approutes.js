import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.js";
import AboutUs from "./pages/About.js";
import Services from "./pages/Services.js";
import Community from "./pages/Community.js";
import Event from "./pages/Event.js";
import Contact from "./pages/Contact.js";
import Jobportal from "./pages/Jobportal.js";
import Learningapplication from "./pages/learninigapp.js";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/about" element={<AboutUs />} />
      <Route path="/" element={<Home/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/community" element={<Community/>}/>
      <Route path="/event" element={<Event/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/jobportal" element={<Jobportal/>}/>
      <Route path="/learningapplication" element={<Learningapplication/>}/>
    </Routes>
  );
};

export default AppRoutes;