import LawyerCard from "../components/LawyerCard"

function Lawyers(){

return(

<div className="lawyers-page">

<h1>Our Attorneys</h1>

<div className="lawyer-grid">

<LawyerCard
name="Rehema Kassim"
role="Head of strategy and Senior partner"

/>

<LawyerCard
name="Beatrice Nzula"
role="Managing Partner"
/>

<LawyerCard
name="Macharia Kimeri"
role="Partner"
/>

</div>

</div>

)

}

export default Lawyers