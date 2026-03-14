import { useState } from "react"

function Contact(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [message,setMessage] = useState("")

function submitForm(e){

e.preventDefault()

fetch("http://localhost:5000/contact",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({name,email,message})

})

}

return(

<form onSubmit={submitForm}>

<input
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<textarea
placeholder="Message"
onChange={(e)=>setMessage(e.target.value)}
></textarea>

<button>Send</button>

</form>

)

}

export default Contact