import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import { Routes, Route } from 'react-router-dom';
import AddProduct from './pages/Add/AddProduct';
import ViewProduct from './pages/View/ViewProduct';
import { ToastContainer } from 'react-toastify';
import Footer from './pages/Footer/Footer';

function App() {
  // Backend base URL
  const url = 'https://localhost:5000/api/Products';

  return (
    <div>
      <Navbar />
      
      <div className="app-content d-flex">
        <Sidebar />
        <div className="app-pages flex-grow-1 p-3">
          <Routes>
            <Route path="/" element={<ViewProduct baseUrl={url} />} />
            <Route path="/add-product" element={<AddProduct baseUrl={url} />} />
            <Route path="/view-product" element={<ViewProduct baseUrl={url} />} />
          </Routes>
        </div>
      </div>
      <ToastContainer position="top-right" />
      <Footer/>
    </div>
  );
}

export default App;
