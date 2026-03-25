
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Contact from "./pages/Contact";
import ViewResort from "./pages/ViewResort";

import Resorts from "./pages/Resorts";
import { Route, Routes } from "react-router-dom";
import Profile from "./pages/Profile";
import Footer from "./components/Footer";
import Wishlist from "./pages/Wishlist";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminAddResort from "./admin/pages/AdminAddResort";
import AdminManage from "./admin/pages/AdminManage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
       
        <Route path="/resorts" element={<Resorts/>} />
        <Route path="/singleResort" element={<ViewResort />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wishlist" element={<Wishlist />} />


         <Route path="/admin" element={<AdminDashboard />} />
         <Route  path="/admin-resort" element={<AdminAddResort />}/>
         <Route  path="/admin-manage" element={<AdminManage />}/>
       
      </Routes>
      <Footer/>
      
    </>
  );
}

export default App;
