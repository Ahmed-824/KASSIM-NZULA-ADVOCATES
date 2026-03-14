import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Lawyers from "./pages/Lawyers"
import Contact from "./pages/Contact"

function App() {

return (

<BrowserRouter>

<div className="app-container">

<Navbar />

<main className="main-content">

<Routes>

<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/services" element={<Services />} />
<Route path="/lawyers" element={<Lawyers />} />
<Route path="/contact" element={<Contact />} />

{/* Future 404 Page */}
<Route path="*" element={<h1>Page Not Found</h1>} />

</Routes>

</main>

<Footer />

</div>

</BrowserRouter>

)

}

export default App