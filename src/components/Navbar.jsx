import { Link } from "react-router-dom"

function Navbar(){

return(

<nav className="navbar">

<div className="logo">
Kassim & Nzula Advocates
</div>

<ul className="nav-links">

<li><Link to="/">Home</Link></li>
<li><Link to="/about">About</Link></li>
<li><Link to="/services">Practice Areas</Link></li>
<li><Link to="/lawyers">Attorneys</Link></li>
<li><Link to="/contact">Contact</Link></li>

</ul>

</nav>

)

}

export default Navbar