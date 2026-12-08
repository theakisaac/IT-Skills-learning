
import Container from "../component/Container";


function Contact() {

    return (
      <section className="mx-auto text-center bg-primary py-14">

<Container>

       <h1 className="text-3xl font-bold">Ready to start your next <span font-script>adventure</span>?</h1>
        <p className="mb-5 mt-1 text-black">Reach out to us now and we take it up from there.</p>
       
       <div className="flex gap-6 justify-center">
                 
<a href="#explore" className="border rounded-lg border-secondary px-4 py-2 text-secondary hover:border-white hover:text-white">Talk to us</a>

<button className="bg-secondary px-4 rounded-xl hover:bg-secondary/80 hover:text-primary text-white">Book your Trip</button>

</div> 
</Container>


        </section>
    )
}

export default Contact;