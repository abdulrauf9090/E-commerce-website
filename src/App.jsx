import Home from "./pages/Home";
import Contact from "./pages/Contact"
import About from "./pages/About"
import SignUp from "./pages/SignUp"
import Account from "./pages/Account"
import Cart from "./pages/Cart"
import Wishlist from "./pages/Wishlist"
import Shop from "./pages/Shop"
import PrivacyPolicy from "./pages/PrivacyPolicy"
import ToU from "./pages/ToU"
import Faq from "./pages/Faq"
import SignIn from './pages/SignIn'
import { Routes, Route } from 'react-router-dom'
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/account" element={<Account />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/wishlist" element={<Wishlist />}/>
        <Route path="/shop" element={<Shop />}/>
        <Route path="/privacypolicy" element={<PrivacyPolicy />}/>
        <Route path="/tou" element={<ToU />}/>
        <Route path="/faq" element={<Faq />}/>
        <Route path="/login" element={<SignIn />}/>
      </Routes>
    </div>
  )
}