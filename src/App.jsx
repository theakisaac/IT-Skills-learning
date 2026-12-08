import Navbar from "./component/Navbar";
import Hero from "./sections/Hero";
import background from "./assets/background.jpg";
import Explore from "./sections/Explore";
import Services from "./sections/Services";
import Contact from "./sections/Contact";
import Testimonials from "./sections/Testimonials";
import Footer from "./component/Footer"

function App() {

  return(
<>
<div className="relative min-h-screen bg-cover bg-position-[center_80%] md:bg-position-[center_65%]"
style={{ backgroundImage: `url(${background})`}}
>
  <div className="absolute inset-0 bg-teal-950/40"></div>
<Navbar />
<Hero />
</div>

<Explore />
<Services />
<Testimonials />
<Contact />
<Footer />

</>
  );
}

export default App;