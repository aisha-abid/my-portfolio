import React from 'react'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Services from './components/Services'
import Work from './components/Work'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import { projects, projectPath } from './data/projects'

const HomePage = () => (
  <>
    <Home/>
    <About/>
    <Skills/>
    <Services/>
    <Work/>
    <Projects/>
    <Testimonials/>
    <Contact/>
  </>
)

const App = ({ path = '/' }) => {
  const normalized = path.endsWith('/') ? path : `${path}/`
  const project = projects.find((item) => projectPath(item) === normalized)

  let page = <NotFound/>
  if (normalized === '/' || normalized === '/index.html/') page = <HomePage/>
  else if (project) page = <ProjectPage project={project}/>

  return (
    <>
      <Navbar/>
      <main>{page}</main>
      <Footer/>
    </>
  )
}

export default App
