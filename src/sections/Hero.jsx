import Container from "../component/Container";
import Button from "../component/Button";


function Hero(){

    return (

        <section  className="relative text-center text-white items-center z-20">
        <Container>
              <h1 className="text-4xl tracking-tight font-extrabold font-body md:text-6xl">The World is yours. Explore it <span className="text-5xl md:text-7xl font-script text-primary">Boundlessly</span> .</h1>
        <p className="text-sm mt-3 mb-10 md:text-lg md:px-22">From breathtaking escapes to extraordinary adventures, we create seamless travel experiences designed around you.</p>
         
         <div className="flex items-center gap-4 justify-center">
          
                    <button className="border rounded-lg border-white px-8 py-2 text-white hover:border-primary hover:text-primary">Book your Trip</button>
<Button>Book your Trip</Button>
         </div>
        </Container>
      </section>
    )
}

export default Hero;