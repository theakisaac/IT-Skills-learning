import Button from "../component/Button";
import Container from "../component/Container";


function Contact() {

    return (
      <section className="mx-auto text-center bg-primary py-9">

<Container>

       <h1 className="text-3xl font-bold">Ready to start your next <span font-script>adventure</span>?</h1>
        <p>Talk to us now and we take it up from there.</p>
       
       <div className="flex">
                 
<a href="#explore" className="border rounded-lg border-white px-8 py-2 text-white hover:border-primary hover:text-primary">Exploere Destinations</a>

<Button>Book your Trip</Button>

</div> 
</Container>


        </section>
    )
}

export default Contact;