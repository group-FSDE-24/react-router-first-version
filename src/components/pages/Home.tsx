import { Link, Route, Routes } from "react-router"
import Services1 from "./HomeComponents/Services1"
import Services2 from "./HomeComponents/Services2"
import Services3 from "./HomeComponents/Services3"

function Home() {

    return (
      <main>
        <h1>HOME</h1>
        <ul>
            <li>
            <Link to="/services1">
            Services1
            </Link>
            </li>
            <li>
            <Link to="/services2">
            Services2
            </Link> 
            </li>
            <li>
            <Link to="/services3">
            Services3
            </Link>

            </li>
        </ul>

        <Routes>
            <Route path="/services1" element={<Services1/>}/>
            <Route path="/services2" element={<Services2/>}/>
            <Route path="/services3" element={<Services3/>}/>

        </Routes>
      </main>
    )
  }
  
  export default Home
  