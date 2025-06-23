import React from 'react';
import './App.css'
import Home from './views/Home/Home';
import MyAppointments from './views/MyAppointments/MyAppointments';
import Register from "./views/Register/Register"
import Login from './views/Login/Login';

function App() {
return (
   <>

  <Home />
  <MyAppointments appointments />
  <Register/>
  <Login/>
  </>
);
}
  
export default App;
