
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
           
         
            <div className="mx-auto items-center text-center mb-5">
                <h1 className="text-3xl font-bold">There's a place for you...</h1>
<p>Enjoying the wonders of the world without limits</p></div>

<div className="grid border border-secondary w-[70%] md:w-[80%] rounded-2xl py-1 px-1 mx-auto justify-center gap-5 md:grid-cols-3">
{
trips.map((trip) => {
    return (
        <div key={trip.destination} className="border rounded-2xl border-primary w-full py-1 px-1">
            
            <img 
            src={trip.image} 
            alt={trip.destination} 
            className=" h-60 object-cover w-full mb-2 rounded-2xl"/>
<div className="py-1 px-1 my-2">
    <p className="text-xs font-semibold mb-1 w-fit px-2 py-1 rounded-lg bg-primary">FEATURED DESTINATIONS</p>

    <h3 className="text-xl font-bold text-secondary">{trip.destination}</h3>
<p>{trip.duration}</p>
<p>#{trip.price.toLocaleString("en-NG")}</p>

<ul className="flex gap-1 flex-wrap">
    {
        trip.packages.map((packageName) => {
            return (
                <li key={packageName} className="text-sm">| {packageName}</li>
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

export default Explore
























// function Explore() {


//     return (

//         <section id="explore" className="mx-auto my-15 text-center">
// <Container>

//                           <h1 className="text-2xl text-secondary tracking-tight font-extrabold font-body md:text-4xl">There's a destination curated for you.</h1>

//         <p>From serene island retreats to vibrant cities, discover destinations worth travelling for.</p>

// <div className="w-full my-9 grid md:grid-cols-3 gap-5 justify-center">
//     {
//         trips.map((trip) => {
//             return (
//                 <div key={trip.destination} className="relative">
//                     <img 
//                     src={trip.image} 
//                     alt={trip.destination} className="w-full h-90 rounded-xl object-cover"/>

//       <div className="absolute bottom-2 left-1/2 bg-black/30 w-[95%] h-30 -translate-x-1/2 rounded-xl backdrop-blur-sm border-white border-1 p-4 shadow-lg">


// </div>

//                 </div>
//             )
//         })
//     }
// </div>

// </Container>

//     </section>
//     )
// }

// export default Explore;