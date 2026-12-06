import Container from "../component/Container";
import Button from "../component/Button";


function Hero(){

    return (

        <section id="home"  className="relative my-5 text-center text-white items-center z-20 py-16">
        <Container>
          <p className="border bg-cyan-900/50 px-5 py-2 rounded-full mx-auto text-sm font-bold mb-4 w-fit flex items-center">LAGOS - NIGERIA & BEYOND</p>
              <h1 className="text-4xl tracking-tight font-extrabold font-body md:text-6xl">The World is yours. Explore it <span className="text-5xl md:text-7xl font-script text-primary">Boundlessly</span> .</h1>
        <p className="text-sm mt-3 mb-10 md:text-lg md:px-22">From breathtaking escapes to extraordinary adventures, we create seamless travel experiences designed around you.</p>
         
         <div className="flex items-center gap-4 justify-center">
          
                    <button className="border rounded-lg border-white px-8 py-2 text-white hover:border-primary hover:text-primary">Explore Destinations</button>
<Button>Book your Trip</Button>
</div>

<div className="flex justify-center gap-13 px-1 py-6 my-7">
  
  <div className="border-l border-primary px-2 py-2">
    <h1 className="text-4xl font-script md:text-6xl">1,250+</h1>
    <p className="text-sm text-primary">Happy Travellers</p>
  </div>

  <div className="border-l border-primary px-2 py-2">
    <h1 className="text-4xl font-script md:text-6xl">8+</h1>
    <p className="text-sm text-primary">Travel Services</p>
  
    </div>
  <div className="px-2 py-2 border-l border-primary">
    <h1 className="text-4xl font-script md:text-6xl">23+</h1>
    <p className="text-sm text-primary">Destinations</p>
  
  </div>
</div>
         
        </Container>
      </section>
    )
}

export default Hero;