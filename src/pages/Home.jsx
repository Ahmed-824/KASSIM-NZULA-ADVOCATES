import Hero from "../components/Hero"
import AnimatedSection from "../components/AnimatedSection"
import PracticeCard from "../components/PracticeCard"
import Testimonial from "../components/Testimonial"

function Home(){

return(

<div>

<Hero/>

<AnimatedSection>

<section className="home-services">

<h2>Our Practice Areas</h2>

<div className="service-grid">

<PracticeCard
title="Corporate Law"
description="Advising businesses on governance, compliance and transactions."
/>

<PracticeCard
title="Dispute Resolution"
description="Strategic litigation and arbitration services."
/>

<PracticeCard
title="Real Estate"
description="Legal guidance for property transactions and development."
/>

<PracticeCard
title="Employment Law"
description="Advisory services on employment relations and compliance."
/>

</div>

</section>

</AnimatedSection>

<AnimatedSection>

<section className="testimonials">

<h2>Client Testimonials</h2>

<Testimonial
quote="Excellent legal expertise and professional service."
name="Corporate Client"
/>

<Testimonial
quote="Highly knowledgeable attorneys who understand Kenyan law."
name="Business Owner"
/>

</section>

</AnimatedSection>

</div>

)

}

export default Home