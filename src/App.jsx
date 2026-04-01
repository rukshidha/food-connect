import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/home";
import Dashboard from "./pages/dashboard";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import About from "./pages/about";
import OfferForm from "./pages/offerForm";
import RequestForm from "./pages/requestForm";
import Testimonials from "./pages/Testimonials";

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">

        {/* 🔝 Navbar */}
        <Navbar />

        {/* 📄 Main Content */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/offer" element={<OfferForm />} />
            <Route path="/request" element={<RequestForm />} />
            <Route path="/testimonials" element={<Testimonials />} />

            {/* ❌ 404 Page */}
            <Route
              path="*"
              element={
                <div className="text-center mt-5">
                  <h2>404 - Page Not Found</h2>
                  <p>Oops! The page you're looking for doesn't exist.</p>
                </div>
              }
            />
          </Routes>
        </main>

        {/* 🔻 Footer */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;