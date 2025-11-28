import Extensions from './components/Extensions'
import FAQ from './components/FAQ'
import Features from './components/Features'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import StayUp from './components/StayUp'



function App() {
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Features/>
        <Extensions/>
        <FAQ/>
        <StayUp/>
      </main>
      <Footer/>
    </>
  )
}

export default App
