import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/Adout/About'
import Title from './components/Title/Title'
import Catlog from './components/catlog/catlog'
import Team from './components/Team/Team'
import Contact from './components/Contact/Contact'
import SocialCards from './components/SocialCards/SocialCards'
const App = () => {
  return (

    <div>
     <Navbar/> 
     <Hero id="Home"/>
     <div className='container'>
        <Title/>
       <About id="About"/>
       <Catlog/>
       <SocialCards id="Cards" />
        <Team id="Team" />
     </div>
     <Contact id="Contact"/>
    </div>
  )
}

export default App
