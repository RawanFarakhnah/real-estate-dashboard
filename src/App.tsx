import { BrowserRouter, Route, Routes } from "react-router-dom"
import PropertyList from "./pages/PropertyList"
import PropertyDetails from "./pages/PropertyDetails"
import NotFound from "./pages/NotFound"
import './index.css';
 
function App() {
  return (    
    <BrowserRouter>
       <Routes>
         <Route path="/" element={<PropertyList />}></Route>
         <Route path="/property/:id" element={<PropertyDetails />}></Route>
         <Route path="*" element={<NotFound />}></Route>
       </Routes>
    </BrowserRouter>
  )
}

export default App
