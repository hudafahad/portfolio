import Home from "./profile/Home";
import Skills from "./profile/Skills";
import React from "react";
import { Route,Routes,Link } from "react-router-dom";
import './App.css';
function App (){
return (
<nav> 
  <Link to = "/" >"Home"</Link>
  <Link to = "/Skills"> "skill"</Link>
 <Routes>
<Route path="/" 
element= {<Home />}/>
<Route path="/Skills" 
element ={<Skills />}/>
 </Routes>
</nav>

)
}
export default App ;