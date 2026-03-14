import { Link } from "react-router-dom"

function LawyerCard({name,role,id}){

return(

<div className="lawyer-card">

<div className="lawyer-img"></div>

<h3>{name}</h3>

<p>{role}</p>

<Link to={`/lawyer/${id}`}>

<button>View Profile</button>

</Link>

</div>

)

}

export default LawyerCard