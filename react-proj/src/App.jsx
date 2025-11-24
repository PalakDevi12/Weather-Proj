import viteLogo from '/vite.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import Profile from './Pages/Profile';
import Favorites from './Pages/Favorites';
import Explore from './Pages/Explore';
import Login from './Pages/Login';
import PageNotFound from'./Pages/PageNotFound'
import Register from './Pages/Register';
import EditProfile from './Pages/EditProfile';
import { AuthProvider } from './Context/Authcontext';
import { LocationProvider } from './Context/Locationcontext';


function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
      <LocationProvider>
      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/Favorites" element={<Favorites/>}/>
       <Route path="/Explore" element={<Explore/>}/>
       <Route path="/Login" element={<Login/>}/>
              <Route path="/Profile" element={<Profile/>}/>
              <Route path="/edit-profile" element={<EditProfile/>}/>
       <Route path="/Register" element={<Register/>}/>
               <Route path="*/" element={<PageNotFound />} />

      </Routes>
      </LocationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
