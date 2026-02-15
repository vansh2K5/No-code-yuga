import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Register from "./pages/Register";
import Sponsor from "./pages/Sponsor";
import PastEvent from "./pages/PastEvent";
import EventFlow from "./pages/EventFlow";
import NotFound from "./pages/NotFound";
import introVideo from "@/assets/Video_Generation_With_Text_Animation (1).mp4";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/event-flow" element={<EventFlow />} />
        <Route path="/register" element={<Register />} />
        <Route path="/sponsor" element={<Sponsor />} />
        <Route path="/past-event" element={<PastEvent />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

const App = () => {
  const [showIntro, setShowIntro] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sfxEnabled = true;
  const sfxVolume = 0.6;
  const cropZoom = 1.1;
  const cropY = 45;

  const getAudioCtx = () => {
    if (audioCtxRef.current) return audioCtxRef.current;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtxRef.current = new Ctx();
    return audioCtxRef.current;
  };

  const playUiSfx = async (preset: "boot" | "click" | "toggle" | "end" | "transition") => {
    try {
      if (!sfxEnabled) return;
      const ctx = getAudioCtx();
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      if (preset === "transition") {
        const now = ctx.currentTime;

        const durationSec = 0.6;
        const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * durationSec), ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.7;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.exponentialRampToValueAtTime(260, now + durationSec);
        filter.Q.setValueAtTime(0.9, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12 * sfxVolume, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        const tone = ctx.createOscillator();
        tone.type = "square";
        tone.frequency.setValueAtTime(740, now);
        tone.frequency.exponentialRampToValueAtTime(180, now + 0.32);
        const toneGain = ctx.createGain();
        toneGain.gain.setValueAtTime(0.0001, now);
        toneGain.gain.exponentialRampToValueAtTime(0.08 * sfxVolume, now + 0.02);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        tone.connect(toneGain);
        toneGain.connect(ctx.destination);

        noise.start(now);
        noise.stop(now + durationSec);
        tone.start(now);
        tone.stop(now + 0.38);
        return;
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = preset === "click" ? "square" : preset === "toggle" ? "triangle" : "sawtooth";

      const base = preset === "boot" ? 220 : preset === "click" ? 880 : preset === "toggle" ? 440 : 196;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * (preset === "end" ? 0.6 : 1.6), now + 0.12);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime((preset === "click" ? 0.08 : 0.05) * sfxVolume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (preset === "boot" ? 0.22 : preset === "end" ? 0.28 : 0.12));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (preset === "boot" ? 0.24 : preset === "end" ? 0.3 : 0.14));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!showIntro) return;
    const v = videoRef.current;
    if (!v) return;

    const tryPlay = async () => {
      try {
        v.muted = false;
        v.volume = 1;
        await v.play();
      } catch {
        try {
          v.muted = true;
          await v.play();
          v.muted = false;
        } catch {
          // ignore
        }
      }
    };

    void tryPlay();

    void playUiSfx("boot");

    return () => {
    };
  }, [showIntro]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">
                <AnimatedRoutes />
              </main>
              <Footer />
            </div>
          </motion.div>

          <AnimatePresence>
            {showIntro ? (
              <motion.div
                key="intro"
                initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.12, filter: "blur(10px)" }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
                className="fixed inset-0 z-50 intro-shell"
              >
                <div className="intro-stage">
                  <div className="intro-frame">
                    <div className="intro-frame-video">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        preload="auto"
                        muted={false}
                        onEnded={() => {
                          void playUiSfx("end");
                          void playUiSfx("transition");
                          setShowIntro(false);
                        }}
                        className="intro-video"
                        style={{ objectPosition: `50% ${cropY}%`, transform: `scale(${cropZoom})` }}
                      >
                        <source src={introVideo} type="video/mp4" />
                      </video>
                      <div className="intro-vignette" />
                      <div className="intro-scanlines" />
                      <div className="intro-grain" />
                    </div>

                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
