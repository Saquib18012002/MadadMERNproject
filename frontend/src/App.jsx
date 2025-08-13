import React, { useState } from 'react'
import Home from './pages/Home/Home'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Cart from './pages/Cart/Cart'
import LoginPopup from './components/LoginPopup/LoginPopup'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import MyOrders from './pages/MyOrders/MyOrders'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify/Verify'
import AboutUs from './components/AboutUs/AboutUs'
import PrivacyPolicy from './components/PrivacyPolicy/PrivacyPolicy'
import EmpRegister from './pages/EmpRegister/EmpRegister'
import Chatbot from './components/Chatbot/Chatbot';
import FeedbackForm from './components/FeedbackForm/FeedbackForm';

const App = () => {

  const [LoginType, setLoginType] = useState(null);
   const [selectedServiceId, setSelectedServiceId] = useState(null);
  return (
    <>
    <ToastContainer/>
    {LoginType && <LoginPopup LoginType={LoginType} setLoginType={setLoginType} />}
      <div className='app'>
        <Navbar setLoginType={setLoginType} />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/order' element={<PlaceOrder />}/>
          <Route path='/myorders' element={<MyOrders />}/>
          <Route path='/verify' element={<Verify />}/>
          <Route path='/AboutUs' element={<AboutUs />}/>
          <Route path='/PrivacyPolicy' element={<PrivacyPolicy />}/>
          <Route path="/emp-register" element={<EmpRegister />} />
          {/* <Route path="/FeedbackForm" element={<FeedbackForm/>}/> */}
        </Routes>
      </div>
      <Footer />
      <Chatbot />
      <FeedbackForm serviceId={selectedServiceId} /> 
    </>
  )
}

export default App
