import Container from "../component/Container";
import Button from "../component/Button";
import TypingText from "../component/TypingText";

function Hero(){

    return (

        <section id="home"  className="relative my-5 text-center text-white items-center z-20 py-10">
        <Container>
          <p className="border bg-cyan-900/50 px-3 py-2 rounded-full mx-auto text-xs font-bold mb-2 w-fit flex items-center">LAGOS - NIGERIA & BEYOND</p>
              <h1 className="text-2xl tracking-tight font-extrabold font-body md:text-6xl">The World is yours. Explore it <TypingText /></h1>
        <p className="text-sm leading-tight mb-10 md:text-lg md:px-22">From breathtaking escapes to extraordinary adventures, we create seamless travel experiences designed around you.</p>
         
         <div className="flex items-center gap-2 justify-center">
          
<a href="#explore" className="border text-xs rounded-lg border-white px-4 py-2 text-white hover:border-primary hover:text-primary">Explore Destinations</a>

<Button>Book your Trip</Button>
</div>

<div className="flex justify-center gap-7 px-1 py-4 my-7">
  
  <div className="border-l border-primary px-2 py-2">
    <h1 className="text-xl font-script md:text-6xl">1,250+</h1>
    <p className="text-xs text-primary">Happy Travellers</p>
  </div>

  <div className="border-l border-primary px-2 py-2">
    <h1 className="text-xl font-script md:text-6xl">8+</h1>
    <p className="text-xs text-primary">Travel Services</p>
  
    </div>
  <div className="px-2 py-2 border-l border-primary">
    <h1 className="text-xl font-script md:text-6xl">35+</h1>
    <p className="text-xs text-primary">Destinations</p>
  
  </div>
</div>
         
        </Container>
      </section>
    )
}

export default Hero;