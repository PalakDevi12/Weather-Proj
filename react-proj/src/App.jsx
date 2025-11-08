import viteLogo from '/vite.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import Profile from './Pages/Profile';
import Favorites from './Pages/Favorites';
import Explore from './Pages/Explore';
import Login from './Pages/Login';
import LoginData from './Pages/LoginData';
import PageNotFound from'./Pages/PageNotFound'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/Profile" element={<Profile/>}/>
       <Route path="/Favorites" element={<Favorites/>}/>
       <Route path="/Explore" element={<Explore/>}/>
       <Route path="/Login" element={<Login/>}/>
      </Routes>
    </BrowserRouter>

    // <PageNotFound/>
    // <LoginData/>
  );
}

export default App;
