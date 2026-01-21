// import React, { useEffect } from 'react';
// import './App.css';
// import { BrowserRouter as Router, useLocation } from 'react-router-dom';
// import Header from './components/header';
// import Footer from './components/footer';
// import AppRoutes from './approutes';

// const LayoutWrapper = () => {
//   const location = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [location]);

//   return (
//     <div className="flex flex-col min-h-screen">
//       <Header />
//       <main className="flex-1 pt-0">
//         <AppRoutes />
//       </main>
//       <Footer />
//     </div>
//   );
// };

// const App = () => {
//   return (
//     <Router>
//       <LayoutWrapper />
//     </Router>
//   );
// };

// export default App;


import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import AppRoutes from "./approutes";

// 🔹 NEW IMPORTS
import { ModalProvider } from "./context/ModalContext";
import JoinCommunityModal from "./pages/Joincommunity";
import { Toaster } from "react-hot-toast";

const LayoutWrapper = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-0">
        <AppRoutes />
      </main>
      <Footer />
      <JoinCommunityModal />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <ModalProvider>
        <Toaster position="top-right" />
        <LayoutWrapper />
      </ModalProvider>
    </Router>
  );
};

export default App;
