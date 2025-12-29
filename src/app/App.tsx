import { useState, useEffect } from "react";
import {
  Brain,
  Sparkles,
  Zap,
  Network,
  BrainCircuit,
  Cpu,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import logo from "../public/footer-logo.png";

export default function App() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [animatedWord, setAnimatedWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([]);

  const words = ["AI-Powered", "Intelligent", "Revolutionary"];

  // Generate random particles for background animation
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentWord = words[wordIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (animatedWord.length < currentWord.length) {
            setAnimatedWord(currentWord.slice(0, animatedWord.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (animatedWord.length > 0) {
            setAnimatedWord(animatedWord.slice(0, -1));
          } else {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? 50 : 150
    );

    return () => clearTimeout(timeout);
  }, [animatedWord, isDeleting, wordIndex]);

  const handleNotifyMe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#1F2937] relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: "#BEFF00",
              animation: `float ${5 + particle.delay}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>

      {/* Neural Network Lines Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="#BEFF00"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Logo Section */}
        <div className="pt-12 pb-6 text-center">
          <div className="relative inline-block">
            <img
              src={logo}
              alt="RecruitU"
              // className={`h-20 md:h-28 mx-auto transition-all duration-1000 cursor-pointer hover:scale-110 ${
              //   logoLoaded ? "animate-logo-entrance" : "opacity-0"
              // }`}
              onLoad={() => setLogoLoaded(true)}
              style={{
                height: 300,
                width: "auto",
                cursor: "pointer",
                // animation: logoLoaded
                //   ? "logoFloat 3s ease-in-out infinite, logoEntrance 1s ease-out"
                //   : "none",
                // filter: "drop-shadow(0 0 30px rgba(190, 255, 0, 0.5))",
              }}
            />
            {/* Glowing rings around logo */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background: `radial-gradient(circle, rgba(190, 255, 0, 0.3) 0%, transparent 70%)`,
                animation: "pulse 2s ease-in-out infinite",
                filter: "blur(20px)",
              }}
            />
          </div>
        </div>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="max-w-6xl w-full">
            <div className="text-center mb-12">
              {/* Coming Soon Badge */}
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 border-2 border-[#BEFF00] bg-[#BEFF00]/10 backdrop-blur-sm">
                <Sparkles className="w-5 h-5 text-[#BEFF00] animate-pulse" />
                <span className="text-[#BEFF00] tracking-wider">
                  LAUNCHING SOON
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-7xl mb-6 text-white">
                The Future of
                <br />
                <span
                  className="bg-gradient-to-r from-[#BEFF00] to-white bg-clip-text text-transparent inline-block"
                  style={{ fontWeight: 900 }}
                >
                  {animatedWord}
                  <span className="animate-pulse">|</span>
                </span>
                <br />
                <span className="text-white">Recruitment</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12">
                Experience next-generation hiring powered by advanced AI. Smart,
                fast, and incredibly intelligent.
              </p>

              {/* Email Form */}
              <form
                onSubmit={handleNotifyMe}
                className="max-w-xl mx-auto mb-12"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-14 px-6 bg-white/10 border-2 border-[#BEFF00]/30 text-white placeholder:text-gray-400 rounded-xl backdrop-blur-sm focus:border-[#BEFF00] focus:bg-white/20 transition-all"
                  />
                  <Button
                    type="submit"
                    className="h-14 px-8 bg-[#BEFF00] hover:bg-[#a8e600] text-[#1F2937] rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-[#BEFF00]/50 group"
                    style={{ fontWeight: 700 }}
                  >
                    Get Early Access
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {isSubscribed && (
                  <div className="flex items-center justify-center gap-2 mt-4 text-[#BEFF00]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      You're on the list! We'll notify you when we launch.
                    </span>
                  </div>
                )}
              </form>
            </div>

            {/* AI Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Feature 1 */}
              <div className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#BEFF00]/20 hover:border-[#BEFF00] transition-all hover:bg-white/10 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BEFF00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-[#BEFF00]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Brain className="w-7 h-7 text-[#BEFF00]" />
                  </div>
                  <h3 className="text-xl mb-3 text-white">AI Brain Matching</h3>
                  <p className="text-gray-400">
                    Neural networks analyze skills, culture fit, and potential
                    to find your perfect candidates
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#BEFF00]/20 hover:border-[#BEFF00] transition-all hover:bg-white/10 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BEFF00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-[#BEFF00]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Zap className="w-7 h-7 text-[#BEFF00]" />
                  </div>
                  <h3 className="text-xl mb-3 text-white">Lightning Fast</h3>
                  <p className="text-gray-400">
                    Automated workflows and instant candidate screening reduce
                    time-to-hire by 80%
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#BEFF00]/20 hover:border-[#BEFF00] transition-all hover:bg-white/10 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BEFF00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-[#BEFF00]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Network className="w-7 h-7 text-[#BEFF00]" />
                  </div>
                  <h3 className="text-xl mb-3 text-white">Smart Insights</h3>
                  <p className="text-gray-400">
                    Real-time analytics and predictive insights help you make
                    data-driven hiring decisions
                  </p>
                </div>
              </div>
            </div>

            {/* Tech Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div
                  className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-[#BEFF00] to-white bg-clip-text text-transparent"
                  style={{ fontWeight: 900 }}
                >
                  10x
                </div>
                <div className="text-gray-400">Faster Screening</div>
              </div>
              <div className="text-center">
                <div
                  className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-[#BEFF00] to-white bg-clip-text text-transparent"
                  style={{ fontWeight: 900 }}
                >
                  95%
                </div>
                <div className="text-gray-400">Match Accuracy</div>
              </div>
              <div className="text-center">
                <div
                  className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-[#BEFF00] to-white bg-clip-text text-transparent"
                  style={{ fontWeight: 900 }}
                >
                  24/7
                </div>
                <div className="text-gray-400">AI Assistant</div>
              </div>
              <div className="text-center">
                <div
                  className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-[#BEFF00] to-white bg-clip-text text-transparent"
                  style={{ fontWeight: 900 }}
                >
                  ∞
                </div>
                <div className="text-gray-400">Possibilities</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="py-8 text-center text-gray-500 border-t border-gray-800">
          <p className="text-sm mb-3 text-white">© 2025 RecruitU | People . Purpose . Placement</p>
        </div>
      </div>

      <style>{`
        @keyframes logoEntrance {
          0% {
            opacity: 0;
            transform: translateY(-50px) scale(0.5) rotate(-10deg);
          }
          60% {
            transform: translateY(5px) scale(1.05) rotate(2deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
        }

        @keyframes logoFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(2deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}
