import "./App.css";
import "./../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";
import "./../node_modules/slick-carousel/slick/slick.css";
import "./../node_modules/slick-carousel/slick/slick-theme.css";

import Navbar from "./components/Navbar/Navbar.jsx";
import Homepage from "./pages/Homepage/Homepage.jsx";
import HomeEvaluation from "./pages/HomeEvaluation/HomeEvaluation.jsx";
import CashOffer from "./pages/CashOffer/CashOffer.jsx";
import SeniorTransition from "./pages/SeniorTransition/SeniorTransition.jsx";
import Blogs from "./pages/Blogs/Blogs.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer/Footer.jsx";
import AboutUs from "./pages/AboutUs/AboutUs.jsx";
import usePageTracking from "./hooks/usePageTracking.js";
import useScrollToTop from "./hooks/useScrollToTop.js";

function App() {
  return (
    <>
      <div className="app-container">
        <Router>
          <PageTracker />
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/home-evaluation" element={<HomeEvaluation />} />
            <Route path="/cash-offer" element={<CashOffer />} />
            <Route
              path="/senior-transition-services"
              element={<SeniorTransition />}
            />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </Router>
      </div>
    </>
  );
}

function PageTracker() {
  usePageTracking();
  return null;
}

function ScrollToTop() {
  useScrollToTop();
  return null;
}

export default App;
