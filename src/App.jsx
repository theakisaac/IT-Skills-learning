import Navbar from "./sections/Navbar"
import Hero from "./sections/Hero"
import background from "./assets/background.jpg"



function App() {

  return(
<>
<div className=" min-h-[600px] bg-cover bg-center "
style={{ backgroundImage: `url(${background})`}}
>
<Navbar />
<Hero />
</div>

</>
  );
}

export default App;