import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import FeatureSection from "./components/FeatureSection";
import Workflow from "./components/Workflow";
import CreateCourse from "./components/CreateCourse";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Inbox from "./components/Inbox";
import Sent from "./components/Sent";
import Drafts from "./components/Drafts";
import Spam from "./components/Spam";
import Trash from "./components/Trash";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-20 px-6">
        <Herosection />
        <FeatureSection />
        <Workflow />
      </div>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/createCourse" element={<CreateCourse />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/sent" element={<Sent />} />
        <Route path="/drafts" element={<Drafts />} />
        <Route path="/spam" element={<Spam />} />
        <Route path="/trash" element={<Trash />} />
        <Route path="*" element={<div>404 - Page Not Found</div>} /> {/* 404 route */}
      </Routes>
    </Router>
  );
};

export default App;