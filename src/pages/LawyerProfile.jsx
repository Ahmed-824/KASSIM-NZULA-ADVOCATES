import { useParams } from "react-router-dom"

function LawyerProfile(){

const {id} = useParams()

return(

<div className="lawyer-profile">

<h1>Attorney Profile</h1>

<h2>Partner {id}</h2>

<p>
Experienced legal professional specializing in corporate law,
commercial transactions and dispute resolution in Kenya.
</p>

<h3>Education</h3>

<ul>
<li>LLB University of Nairobi</li>
<li>Kenya School of Law</li>
</ul>

<h3>Bar Membership</h3>

<p>Law Society of Kenya</p>

</div>

)

}

export default LawyerProfile