import { useState } from "react"

function Contact(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [message,setMessage] = useState("")

const [status,setStatus] = useState("")
const [loading,setLoading] = useState(false)

function submitForm(e){

e.preventDefault()

if(!name || !email || !message){
setStatus("Please fill in all fields")
return
}

setLoading(true)

fetch("http://localhost:5001/contact",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({name,email,message})

})
.then((res)=>res.json())
.then((data)=>{

setStatus("Message sent successfully!")

setName("")
setEmail("")
setMessage("")

setLoading(false)

})
.catch(()=>{

setStatus("Something went wrong. Please try again.")
setLoading(false)

})

}

return(

<div className="contact-page">

<h1>Contact Our Law Firm</h1>

<p>
Reach out to Kassim & Nzula Advocates for professional legal assistance.
</p>

<form className="contact-form" onSubmit={submitForm}>

<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Email Address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<textarea
placeholder="Your Message"
value={message}
onChange={(e)=>setMessage(e.target.value)}
></textarea>

<button type="submit">

{loading ? "Sending..." : "Send Message"}

</button>

</form>

{status && <p className="form-status">{status}</p>}

</div>

)

}

export default Contact