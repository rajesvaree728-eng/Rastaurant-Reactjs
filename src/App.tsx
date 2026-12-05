import About from "./compo/about";
import Booking from "./compo/booking";
import Contact from "./compo/contact";
import Footer from "./compo/footer";
import Gallery from "./compo/Gallery";
import Hero from "./compo/hero";
import Navbar from "./compo/navbar";
import Services from "./compo/service";

function App(){
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <Services/>
        <Gallery />
        <About/>
        <Booking/>
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}
export default App;