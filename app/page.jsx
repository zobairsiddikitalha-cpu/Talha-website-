"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { motion } from "framer-motion";

// ---------------- 3D SCENE ----------------
function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} />

      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh>
          <torusKnotGeometry args={[1.2, 0.35, 120, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} />
        </mesh>
      </Float>

      <OrbitControls enableZoom={false} autoRotate />
    </>
  );
}

// ---------------- MAIN APP ----------------
export default function Page() {
  const [isOpen, setIsOpen] = useState(true);
  const [special, setSpecial] = useState("Loading...");

  const specials = [
    "ðŸ”¥ Ribeye Steak Deluxe",
    "ðŸ Truffle Alfredo Pasta",
    "ðŸŸ Grilled Salmon Lemon Butter",
    "ðŸ° Chocolate Lava Cake"
  ];

  // OPEN NOW SYSTEM (10AM - 3AM)
  useEffect(() => {
    const checkOpen = () => {
      const h = new Date().getHours();
      setIsOpen(h >= 10 || h < 3);
    };
    checkOpen();
    const interval = setInterval(checkOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  // SPECIALS ROTATOR
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setSpecial(specials[i]);
      i = (i + 1) % specials.length;
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* NAV */}
      <div className="fixed top-0 w-full flex justify-between items-center px-6 py-3 bg-black/60 backdrop-blur-md z-50">
        <h1 className="text-[#d4af37] font-bold text-xl">Cozy Corner</h1>

        <div
          className={`px-3 py-1 rounded-full text-sm ${
            isOpen ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {isOpen ? "OPEN NOW" : "CLOSED"}
        </div>
      </div>

      {/* HERO */}
      <section className="h-screen relative flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <Canvas>
            <Scene />
          </Canvas>
        </div>

        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-[#d4af37]"
          >
            Luxury Dining Experience
          </motion.h1>

          <p className="text-gray-300 mt-3">
            Where taste meets cinematic elegance
          </p>

          <div className="mt-5 flex gap-3 justify-center">
            <button className="bg-[#d4af37] text-black px-5 py-2 rounded-full">
              Book Table
            </button>
            <button className="border border-[#d4af37] text-[#d4af37] px-5 py-2 rounded-full">
              View Menu
            </button>
          </div>

          <div className="mt-6 text-orange-300">
            Todayâ€™s Special: {special}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="p-10">
        <h2 className="text-3xl text-center text-[#d4af37] mb-6">
          Menu Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            "Ribeye Steak",
            "Salmon Steak",
            "Chicken Schnitzel",
            "Fettuccine Alfredo",
            "Mushroom Soup",
            "Caesar Salad"
          ].map((item, i) => (
            <div key={i} className="bg-[#15151d] p-4 rounded-xl hover:scale-105 transition">
              ðŸ½ï¸ {item}
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION */}
      <section className="p-10 text-center">
        <h2 className="text-3xl text-[#d4af37]">Reservation</h2>

        <div className="mt-4 flex flex-col gap-3 items-center">
          <input className="p-2 rounded text-black" placeholder="Name" />
          <input className="p-2 rounded text-black" placeholder="Phone" />
          <input type="date" className="p-2 rounded text-black" />

          <button className="bg-[#d4af37] text-black px-6 py-2 rounded-full mt-3">
            Confirm Booking
          </button>
        </div>
      </section>

      {/* LOCATION */}
      <section className="p-10">
        <h2 className="text-3xl text-center text-[#d4af37] mb-4">Location</h2>

        <iframe
          className="w-full h-72 rounded-xl"
          src="https://maps.google.com/maps?q=Cozy%20Corner%20Baku&output=embed"
        />
      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 text-gray-500">
        Â© 2026 Cozy Corner â€” Luxury Dining Experience
      </footer>

    </div>
  );
}
