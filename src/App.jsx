import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Democomponenet from './components/Democomponent.jsx'
import Democlasscomponent from './components/DemoClassComponent.jsx'
import './mycss.css'
import ProfileComponent from './components/ProfileComponent.jsx'
import DemoEventComponent from './components/DemoEventComponent.jsx'
import Calc from './components/Calc.jsx'
import {BrowserRouter, Routes, Route ,Link} from "react-router-dom"
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
function App() {
  return (
    <>
    {/*  <h1>UNITED INSTITUTE OF TECHNOLOGY</h1> */}
   {/* <Democomponenet /> */} 
    {/* <Democlasscomponent /> */}
    {/*<ProfileComponent/> */}
    {/*<DemoEventComponent />*/}
    {/* <Calc/> */}
    {/* <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter> */}
    <StudentForm></StudentForm>
    <StudentList></StudentList>
     </>
  );
}

export default App
