import logo from './logo.svg';
import './App.css';



import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
