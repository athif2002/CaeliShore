import Navbar             from './components/Navbar'
import Hero               from './components/Hero'
import About              from './components/About'
import Spaces             from './components/Spaces'
import Events             from './components/Events'
import Gallery            from './components/Gallery'
import TestimonialsSection from './components/TestimonialsSection'
import Contact            from './components/Contact'
import Footer             from './components/Footer'

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <Hero />
      <About />
      <Spaces />
      <Events />
      <Gallery />
      <TestimonialsSection />
      <Contact />
      <Footer />
    </div>
  )
}
