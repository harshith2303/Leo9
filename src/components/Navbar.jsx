import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Services", "Work", "About", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold tracking-wide cursor-pointer"
        >
          LEO<span className="text-pink-500">9</span>
        </motion.h1>

      
        <ul className="hidden md:flex gap-6">
          {links.map((link, i) => (
            <motion.li
              key={i}
              whileHover={{ scale: 1.1 }}
              className="cursor-pointer hover:text-pink-500 transition"
            >
              {link}
            </motion.li>
          ))}
        </ul>

       
        <button onClick={() => setOpen(!open)} className="md:hidden">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

    
      {open && (
        <motion.ul
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col items-center gap-6 py-6 bg-black/90 md:hidden"
        >
          {links.map((link, i) => (
            <li
              key={i}
              className="cursor-pointer hover:text-pink-500 transition"
            >
              {link}
            </li>
          ))}
        </motion.ul>
      )}
    </nav>
  );
};

export default Navbar;
