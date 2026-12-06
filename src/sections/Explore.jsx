
const trips = [
  {
    destination: "Cape Town",
    date: "15 January 2027",
    price: 850,
    packages: ["Standard", "Premium", "Luxury"],
  },
  {
    destination: "Dubai",
    date: "20 February 2027",
    price: 1200,
    packages: ["Classic", "Premium", "VIP"],
  },
  {
    destination: "Paris",
    date: "10 March 2027",
    price: 1500,
    packages: ["Economy", "Business", "Luxury"],
  },
];


function Explore() {
  return (
    <section className="grid gap-6 md:grid-cols-3">

      {trips.map((trip) => (
        <div key={trip.destination} className="rounded-xl border p-5">

          <h2 className="text-2xl font-bold">
            {trip.destination}
          </h2>

          <p>Trip Date: {trip.date}</p>

          <p className="font-semibold text-primary">
            From ${trip.price}
          </p>

          <h3 className="mt-4 font-semibold">Available Packages</h3>

          <ul>
            {trip.packages.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>

        </div>
      ))}

    </section>
  );
}

export default Explore;



















// import Container from "../component/Container";

// function Explore() {


//     return (

//         <section id="explore" className="mx-auto my-15 text-center">
// <Container>

//                           <h1 className="text-2xl text-secondary tracking-tight font-extrabold font-body md:text-4xl">There's a destination curated for you.</h1>

//         <p>From serene island retreats to vibrant cities, discover destinations worth travelling for.</p>
        
// </Container>

//     </section>
//     )
// }

// export default Explore;


