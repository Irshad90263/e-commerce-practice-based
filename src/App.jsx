import { Link, Route, Routes, useLocation } from "react-router-dom"
import Home from "./Components/Home"
import Details from "./Components/Details"
import AddProduct from "./Components/AddProduct";
import Edit from "./Components/Edit";


function App() {

  const {search,pathname}=useLocation();
  // console.log('location',search,'path',pathname);
  

  return (
    <>
    {(search.length > 0 || pathname != '/') && <Link to={'/'} className="fixed left-[20%] top-[3%] border border-blue-200 text-blue-300 rounded px-5 py-2">Home</Link>}
    <div className="h-screen w-screen flex">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/details/:id" element={<Details/>}/>
          <Route path="/edit/:id" element={<Edit/>}/>
          <Route path="/create" element={<AddProduct/>}/>
        </Routes>
    </div>
    </>
  )
}

export default App
