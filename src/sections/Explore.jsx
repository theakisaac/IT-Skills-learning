import Container from "../component/Container"
const trips = [
    {
        destination: "Nairobi X Zanzibar",
        duration: "6 Days/5 Nights",
        price: 2600000,
        image: "/travelCard/zanzibar.jpg",
        packages: ["Hiking", "Mountaineering", "Quad Biking"]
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
        <section className="py-9 justify-center mx-auto">
<Container>
    <div className="mb-8 text-center">
<h2 className="text-2xl font-bold text-shadow-secondary">Experience unforgettable moments at extraordinary places.</h2>
        <p className="text-sm">From serene island retreats to vibrant cities, discover destinations worth travelling for.</p>
      
    </div>

</Container>
 
 <div className="grid gap-5 mx-auto w-[90%] md:grid-cols-3">
    {
        trips.map((trip) => {
            return (
                <div key={trip.destination} className="relative">
                    <img
                    src={trip.image}
                    alt={trip.destination} className="w-full h-80 object-cover"/>

                    <div className="absolute py-3 text-white text-sm bottom-0 left-1/2 bg-black/30 w-full h-30 -translate-x-1/2 backdrop-blur-sm border-white p-4 shadow-lg">
                    
                    <h3 className=" text-white z-500">
                       Destination: <span className="text-base text-primary font-bold">{trip.destination}</span>
                    </h3>

                    <p>
                        Duration: <span className="text-base text-primary font-bold">{trip.duration}</span>
                    </p>

                    <p>
                        Price: <span className="text-base text-primary font-bold">From #{trip.price.toLocaleString("en-NG")}</span>
                    </p>

                    <ul className="flex gap-2 justify-start">Inclusions: 
                        {
                            trip.packages.map((tripPackage) => {
                                return (
                                    <li>
                                   | <span className="text-base text-primary font-bold">{tripPackage}</span>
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

    
 </div>
        </section>
    )
}

export default Explore;