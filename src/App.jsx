import Dashboard from "./pages/Dashboard.jsx";
import Navbar from "./components /Navbar.jsx";
import Home from "./components /Home.jsx";
import Sessions from "./pages/Sessions.jsx";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
      
        <div className="flex-1 p-4">
          <Home />
          <Sessions />
          <Dashboard />
        </div>
      </div>
    </div>
  );
}
