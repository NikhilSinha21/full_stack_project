import { BrowserRouter as Router,Route, Routes } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Homepage from "./pages/HomePage";
import CommunityPage from "./pages/CommunityPage";
import Navbar from "./components/Navbar";
import CommunityDetail from "./pages/CommunityDetail";

const App =()=>(
  <Router>
    <Navbar />
   <Routes>
    <Route path="/register" element={<RegisterPage/>}/>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/communities" element={<CommunityPage />} />
    <Route path="/community/:id" element={<CommunityDetail />} />
    <Route path="/" element ={<Homepage/>}/>
   </Routes>
  </Router>
);

export default App;