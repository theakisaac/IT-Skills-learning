import Container from "../component/Container";
import Button from "../component/Button";



const trips = [
    {
        destination: "Nairobi X Zanzibar",
        duration: "6 Days/5 Nights",
        price: 2600000,
        image: "/travelCard/zanzibar.jpg",
        packages: ["Jet Ski", "Safari Experience", "Quad Biking"]
    },

    {
        destination: "Rwanda X Uganda Combo",
        duration: "8 Days/7 Nights",
        price: 3600000,
        image: "/travelCard/rwanda.jpg",
        packages: ["City Tour", "Archery", "Ziplining", "Quad Biking"]
    
    },

    {
         destination: "Qatar X Tanzania Experience",
        duration: "6 Days/5 Nights",
        price: 5200000,
        image: "/travelCard/qatar.jpg",
        packages: ["City Tour", "Snorkelling", "Quad Biking"]
   
    }
]

function Explore() {


    return (
        <section id="explore" className="py-9 justify-center mx-auto">
<Container>
    <div className="mb-8 text-center justify-center">
<h2 className="text-xl font-bold text-secondary text-shadow-secondary">Experience unforgettable moments at extraordinary places.</h2>
        <p className="leading-tight text-sm ">From serene island retreats to vibrant cities, discover destinations worth travelling for.</p>
      
    </div>

</Container>
 
 <div className="grid gap-5 mx-auto w-[90%] min-[1100px]:grid-cols-3">
    {
        trips.map((trip) => {
            return (
                <div key={trip.destination} className="relative text-xs">
                    <img
                    src={trip.image}
                    alt={trip.destination} className="w-full hover:border hover:border-primary hover:shadow-2xl h-90 object-cover"/>

                    <div className="absolute py-5 text-white text-base bottom-0 left-1/2 bg-black/30 w-full h-42 -translate-x-1/2 backdrop-blur-sm border-white p-4 shadow-lg">
                   
                    <div className="flex justify-between items-center">
                       <h3 className=" text-white z-500 text-xs">
                       Destination: <span className="text-primary font-bold">{trip.destination}</span>
                    </h3>

                    <Button>
                        <a href="#Contact">View Details</a> 
                    </Button>
                    
                    </div>
                    

                    <p className="mb-2">
                        Duration: <span className="text-xs text-primary">{trip.duration}</span>
                    </p>

                    <p className="mb-2">
                        Price: <span className="text-xs text-primary">From #{trip.price.toLocaleString("en-NG")}</span>
                    </p>

                    <ul className="flex flex-wrap mb-3 gap-1 items-center justify-start text-xs">Inclusions: 
                        {
                            trip.packages.map((tripPackage) => {
                                return (
                                    <li key={tripPackage}>
                                   | <span className="text-primary">{tripPackage}</span>
                                    </li>
                                )
                            })
                        }
                    </ul>
                    
                    </div>
                   
                    </div>

            )
        })
    }
 <Button>Explore more Destinations</Button>
    
 </div>
        </section>
    )
}

export default Explore;