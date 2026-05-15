import { useNavigate } from "react-router-dom";
import { ArrowLeft, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const founders = [
  {
    name: "Raghava",
    role: "Founder & Developer",
    description:
      "Dedicated to creating impactful agricultural solutions. Driving innovation at SmartAgroX to bridge the gap between technology and farming.",
    avatar: "R",
    color: "from-sky-500 to-indigo-600",
    linkedin: "https://www.linkedin.com/in/annalaraghava/",
  },
  {
    name: "Karthik",
    role: "Co-Founder & Lead Developer",
    description:
      "Passionate about leveraging technology to revolutionize agriculture. Building SmartAgroX to empower farmers with AI-driven insights.",
    avatar: "K",
    color: "from-emerald-500 to-teal-600",
    linkedin: "https://www.linkedin.com/in/karthik-singh-0934b7332/",
  },
  {
    name: "Vasantha Kumar",
    role: "Co-Founder & Developer",
    description:
      "Committed to sustainable farming practices and technological innovation. Helping SmartAgroX deliver smart solutions that make a real difference for farmers.",
    avatar: "V",
    color: "from-amber-500 to-orange-600",
  },
];

const Founders = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-gray-950/70 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white/70 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Our Founders
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet the{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Team
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            The minds behind SmartAgroX — building the future of intelligent agriculture.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-2xl mx-auto">
          {founders.map((founder, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-8 hover:bg-white/[0.06] transition-all duration-500 hover:border-emerald-500/30"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex flex-col items-center text-center gap-4">
                {/* Avatar */}
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${founder.color} flex items-center justify-center text-2xl font-bold shadow-lg shadow-emerald-500/20`}
                >
                  {founder.avatar}
                </div>

                <div>
                  <h3 className="text-xl font-semibold">{founder.name}</h3>
                  <p className="text-emerald-400 text-sm font-medium mt-1">
                    {founder.role}
                  </p>
                </div>

                <p className="text-white/60 text-sm leading-relaxed">
                  {founder.description}
                </p>

                {/* Social links */}
                <div className="flex gap-3 mt-2">
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </button>
                  {founder.linkedin && (
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Founders;
