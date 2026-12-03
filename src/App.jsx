import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import About from './pages/About';
import './App.css'
import Additionals from './pages/Additionals';
import AdditionalDetails from './pages/AdditionalDetails';

function App() {

  return (
    <div id="app">
      <Header/>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/projects/:slug"
            element={<ProjectDetails />}
          />
          <Route path="/additionals" element={<Additionals/>}/>
          <Route
            path="/additionals/:slug"
            element={<AdditionalDetails />}
          />
          <Route path="/about" element={<About />} />
        </Routes>
    </div>
  )
}

export default App
