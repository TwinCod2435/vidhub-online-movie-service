import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router";

import Navigation from "./components/Navigation";

import Home from "./pages/Home";
import Live from "./pages/Live";
import Customer from "./pages/Customer";
import Movie from "./pages/Movie";
import Purchase from "./pages/Purchase";
import PurchaseInfo from "./pages/PurchaseInfo"
import Rental from "./pages/Rental";
import RentInfo from "./pages/RentInfo";
import ExampleCarouselImage from './components/ExampleCarouselImage';

function App() {
  return (
    <>
      <div className="App-content">
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/customer" element={<Customer />}/>
            <Route path="/movie" element={<Movie/>}/>
            <Route path="/purchase" element={<Purchase />}/>
            <Route path="/purchaseinfo" element={<PurchaseInfo/>}/>
            <Route path="/rental" element={<Rental/>}/>
            <Route path="/rentinfo" element={<RentInfo/>}/>
            <Route path="/live" element={<Live/>}/>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;