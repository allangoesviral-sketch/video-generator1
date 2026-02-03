import { Background } from "@/components/Background";
import { Dashboard } from "@/components/Dashboard";
import { Overlay } from "@/components/Overlay";
import { CameraRig } from "@/components/CameraRig";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function App() {
  const [activeFeature, setActiveFeature] = useState(0);
  const features = [
    "INTELLIGENT AUTOMATION",
    "REAL-TIME ANALYTICS",
    "SEAMLESS INTEGRATION",
    "FUTURE READY"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950 text-white font-sans selection:bg-cyan-500/30">
      <Background />
      <Overlay />

      {/* Camera Movement Rig */}
      <CameraRig>
        <Dashboard />
      </CameraRig>

      {/* Cinematic Text Overlay */}
      <div className="absolute bottom-24 left-0 right-0 z-40 flex justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
              {features[activeFeature]}
            </h2>
            <div className="mt-2 h-1 w-24 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Floating UI Elements (simulating AR/Video elements) */}
      <motion.div 
        className="absolute top-1/4 left-10 z-30 hidden md:block"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="flex flex-col gap-2">
            {[1,2,3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                    <div className="h-[1px] w-8 bg-white/20"></div>
                    <div className="h-1 w-1 rounded-full bg-blue-400"></div>
                </div>
            ))}
        </div>
      </motion.div>

      <motion.div 
        className="absolute bottom-1/3 right-10 z-30 hidden md:block text-right"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
         <div className="font-mono text-xs text-slate-500">
            SYS.OP.221
            <br />
            INITIALIZING...
         </div>
      </motion.div>

      {/* Video Progress Bar Simulation */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900 z-50">
        <motion.div 
           className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
           animate={{ width: ["0%", "100%"] }}
           transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        />
      </div>

    </div>
  );
}
