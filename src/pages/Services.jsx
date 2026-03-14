import ServiceCard from "../components/ServiceCard"

function Services(){

return(

<div className="services">

<h1>Our Legal Services</h1>

<div className="service-grid">

<ServiceCard
title="Corporate Law"
description="Legal solutions for businesses and organizations."
/>

<ServiceCard
title="Family Law"
description="Support and representation in family matters."
/>

<ServiceCard
title="Criminal Defense"
description="Experienced defense for criminal charges."
/>

<ServiceCard
title="Property Law"
description="Legal services for property disputes and ownership."
/>

</div>

</div>

)

}

export default Services