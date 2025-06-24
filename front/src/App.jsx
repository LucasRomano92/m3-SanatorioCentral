import React from 'react';
import Home from './views/Home/Home';
import Register from "./views/Register/Register"
import Login from './views/Login/Login';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import MyAppointments from './views/MyAppointments/MyAppointments';
function App() {
return (
   <>
<Navbar />
<div style={{
  width: "70vw",
  margin: "auto",
}}>
<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/Login' element={<Login/>} />
  <Route path='/Register' element={<Register/>} />
  <Route path="/myappointments" element={<MyAppointments />} />

  {/* <Route path='/detail/:id' element={<DetailPage/>} /> */}
</Routes>

</div>
  </>
);
}
  
export default App;
