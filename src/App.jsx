import React from 'react'
import Header from './components/Header'
import './index.css'
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Projects from './components/Projects';
import"./all.css"
const App = () => {
  return (
    <>
    <Header />
    <Skills />
    <Projects />
    <Contact />

    </>
  )
}

export default App