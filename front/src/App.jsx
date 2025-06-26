import React from 'react';
import Home from './views/Home/Home';
import Register from "./views/Register/Register"
import Login from './views/Login/Login';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import MyAppointments from './views/MyAppointments/MyAppointments';
import About from './views/About/About';
import Contact from './views/Contact/Contact';
import PageNotFound from './views/PageNotFound/PageNotFound';

function App() {
return (
   <>
<Navbar />
<div style={{
  width: "70vw",
  margin: "auto",
}}>
<Routes>
  <Route path="*" element={<PageNotFound />} />
  <Route path='/' element={<Home />} />
  <Route path='/Login' element={<Login/>} />
  <Route path='/Register' element={<Register/>} />
  <Route path="/myappointments" element={<MyAppointments />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />



  {/* <Route path='/detail/:id' element={<DetailPage/>} /> */}
</Routes>

</div>
  </>
);
}
  
export default App;
