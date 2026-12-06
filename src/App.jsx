import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import background from "./assets/background.jpg"
import Explore from "./sections/Explore"


function App() {

  return(
<>
<div className="relative min-h-screen bg-cover bg-[center_80%] md:bg-[center_65%] "
style={{ backgroundImage: `url(${background})`}}
>
  <div className="absolute inset-0 bg-teal-950/40"></div>
<Navbar />
<Hero />
</div>

<Explore />

</>
  );
}

export default App;