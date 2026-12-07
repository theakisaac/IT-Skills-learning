import Container from "../component/Container";

const trips = [
    {
        destination: "Nairobi X Zanzibar",
        duration: "6 Days/5 Nights",
        price: 260000,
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

        <section id="explore" className="mx-auto my-15 text-center">
<Container>

                          <h1 className="text-2xl text-secondary tracking-tight font-extrabold font-body md:text-4xl">There's a destination curated for you.</h1>

        <p>From serene island retreats to vibrant cities, discover destinations worth travelling for.</p>

<div className="w-full my-9 grid md:grid-cols-3 gap-5 justify-center">
    {
        trips.map((trip) => {
            return (
                <div key={trip.destination} className="relative">
                    <img 
                    src={trip.image} 
                    alt={trip.destination} className="w-full h-90 rounded-xl object-cover"/>

      <div className="absolute bottom-2 left-1/2 bg-black/30 w-[95%] h-30 -translate-x-1/2 rounded-xl backdrop-blur-sm border-white border-1 p-4 shadow-lg">


</div>

                </div>
            )
        })
    }
</div>

</Container>

    </section>
    )
}

export default Explore;


















// const trips = [
//   {
//     destination: "Cape Town",
//     date: "15 January 2027",
//     price: 850,
//     packages: ["Standard", "Premium", "Luxury"],
//   },
//   {
//     destination: "Dubai",
//     date: "20 February 2027",
//     price: 1200,
//     packages: ["Classic", "Premium", "VIP"],
//   },
//   {
//     destination: "Paris",
//     date: "10 March 2027",
//     price: 1500,
//     packages: ["Economy", "Business", "Luxury"],
//   },
// ];


// function Explore() {
//   return (
//     <section className="grid gap-6 md:grid-cols-3">

//       {trips.map((trip) => (
//         <div key={trip.destination} className="rounded-xl border p-5">

//           <h2 className="text-2xl font-bold">
//             {trip.destination}
//           </h2>

//           <p>Trip Date: {trip.date}</p>

//           <p className="font-semibold text-primary">
//             From ${trip.price}
//           </p>

//           <h3 className="mt-4 font-semibold">Available Packages</h3>

//           <ul>
//             {trip.packages.map((item) => (
//               <li key={item}>✓ {item}</li>
//             ))}
//           </ul>

//         </div>
//       ))}

//     </section>
//   );
// }

// export default Explore;
