import Container from "../component/Container";
import Button from "../component/Button";


const services = [
    {name: "Flight Bookings",
       details: "Seamless flight arrangements, tailored to your schedule and preferences",
       image: "/travelCard/flight.jpg"
    },

    {
        name: "Hotel Reservations",
       details: "Exceptional stays, handpicked for comfort, style, and convenience.",
       image: "/travelCard/hotel.jpg"
    },

    {
        name: "Holiday Packages",
        details: "Carefully curated escapes designed around your idea of the perfect holiday.",
        image: "/travelCard/holiday.jpg"
    },

    {
        name: "Visa Assistance",
details: "Professional guidance to help you navigate your travel documentation.",
            image: "/travelCard/visa.jpg"
},

    {
        name: "Personalised Travel Planning",
        details: "Thoughtful itineraries shaped around your interests, budget, and travel style.",
           image: "/travelCard/travel1.jpg"
 }
]

function Services() {

    return (

        <section id="services" className="bg-secondary py-20 text-white">
<Container>

<div className="text-center mb-7">
    <h2 className="text-2xl text-primary font-bold">
            Every detail is thoughtfully arranged.
        
        </h2>
     <p className="text-xs mt-1">
        Whether it's a quick getaway or a journey across continents, we're here to make every step effortless.
        </p>   
</div>

</Container>

<div className="grid gap-8 mx-auto justify-center items-center w-[80%] grid-cols-1 md:grid-cols-4">
    {
        services.map((service) => {
            return (
                <div key={service.name} className="bg-primary/60 rounded-2xl p-3 mx-auto items-center w-full text-primary hover:border hover:border-white">
                   
                   <h3 className="text-xl font-bold my-2">{service.name}</h3>
                   <p className="text-white mb-4 text-sm leading-tight">
                    {service.details}
                   </p>


<div className="relative">
<img
src={service.image}
alt={service.name} className="h-25 object-cover rounded-xl w-full" />

                <Button className="absolute ml-1 mb-1 text-xs bottom-0 left-1/5 -translate-x-1/2">Enquire now</Button>  
                
</div>

                
                </div>
            )
        })
    }
</div>
        
        </section>
    )
}

export default Services;