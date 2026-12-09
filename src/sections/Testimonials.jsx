import Container from "../component/Container";

const testimonials = [

    {
        message: "Absolutely seamless from booking to arrival. Every detail was handled perfectly. I'll definitely be travelling with them again.",
        name: "— Amara O., Lagos",
        stars: "⭐⭐⭐⭐⭐"
    },

    {
        message: "Exceptional service, beautiful experience, and zero stress. They made my dream vacation a reality.",
        name: "— Daniel K., Abuja",
        stars: "⭐⭐⭐⭐"  
    },

    {
        message: "Professional, reliable, and attentive. Every moment felt effortless. Highly recommended!",
        name: "— Chisom E., Port Harcourt",
        stars: "⭐⭐⭐⭐⭐"
    },

     {
        message: "Active and reliable travel agency company who does the right and ensure maximum satisfaction.",
        name: "— Isaac A., Lusaka, Zambia",
        stars: "⭐⭐⭐⭐⭐"
    }

]


function Testimonials() {

    return(
        <section className="py-20">

            <Container>

<div className="text-center mx-auto mb-8">

<p className="bg-primary w-fit mx-auto items-center text-xs mb-2 px-3 py-2 rounded-3xl font-bold text-secondary">CLIENT REAL STORIES</p>
<h2 className="leading-tight text-2xl text-secondary font-bold">Hear directly from our <span className="text-3xl tracking-base font-script">Travellers</span><span className="text-primary">.</span></h2>
<p className="leading-tight text-xs">Discover what our travellers have to say about their experiences with us.</p>

</div> 
       </Container>

<div className="grid min-[1100px]:grid-cols-3  gap-4 w-[80%] justify-center mx-auto">
{
    testimonials.map((testimonial) => {
        return (
            <div key={testimonial.name} className="hover:border hover:border-primary hover:bg-secondary/90 transition duration-500 text-white text-sm  p-5 rounded-4xl bg-secondary">
                <p className="border-l m-2 text-xs border-primary italic pl-2"> {testimonial.message}</p>

                <p className="px-3 mb-3 text-xs text-primary">{testimonial.name}</p>

                <p className="text-xs">{testimonial.stars}</p>
            </div>
        )
    })
}

</div>


       
        </section>
    )
}

export default Testimonials