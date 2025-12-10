import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Landing } from './landing';
import { Cart } from "./Cart";
import { Cart_page } from "./cart_page";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/cart_page" element={<Cart_page />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  );
}

export default App;
