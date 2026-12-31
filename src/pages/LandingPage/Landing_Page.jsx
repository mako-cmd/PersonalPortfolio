import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import TopSection from './sections/TopSection/TopSection'
import Introduction from './sections/Introduction'
import Experience from './sections/Experience/Experience'
import './styles/landing_global.css'
import Projects from './sections/Projects/Projects.jsx'
import Separator from './components/Separator.jsx'
const Landing_Page = () => {
  const { hash } = useLocation()
  const arrivedBy = useNavigationType()

  //Arriving from another page, the section only exists once this has rendered
  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' })
    } else if (arrivedBy !== 'POP') {
      //POP is a refresh or the back button, where the browser keeps its place
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  return (
    <div className=' z-20'>
      <TopSection />
      <Introduction />
      <Experience />
      <Projects />
    </div>
  )
}

export default Landing_Page
