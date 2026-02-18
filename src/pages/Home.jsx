import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Users, Target, Sparkles, ChevronDown, Play, Pause } from "lucide-react";
import bgvdo from "../assets/bgvdo.webm";

const Home = () => {
  const [scrollY, setScrollY] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (videoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setVideoPlaying(!videoPlaying);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Radial glow blobs */}
        <div
          className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(var(--color-primary-rgb,99,102,241),0.16) 0%, transparent 70%)",
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        />
        <div
          className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(var(--color-primary-rgb,99,102,241),0.1) 0%, transparent 70%)",
            transform: `translateY(${scrollY * -0.2}px)`,
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.03,
            backgroundImage:
              "linear-gradient(var(--color-text) 1px, transparent 1px), linear-gradient(90deg, var(--color-text) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Content */}
        <div
          className="relative z-10 w-full px-8 lg:px-20 xl:px-32 text-center"
          style={{ animation: "heroFadeIn 0.9s cubic-bezier(0.16,1,0.3,1) both" }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border mb-8"
            style={{
              background: "rgba(var(--color-primary-rgb,99,102,241),0.08)",
              borderColor: "rgba(var(--color-primary-rgb,99,102,241),0.25)",
            }}
          >
            <Sparkles size={14} style={{ color: "var(--color-primary)" }} />
            <span
              className="text-xs font-bold uppercase"
              style={{ color: "var(--color-primary)", letterSpacing: "0.18em" }}
            >
              Welcome to SkillSync
            </span>
          </div>

          {/* Heading */}
          <h1
            className="font-black leading-none mb-6"
            style={{
              fontSize: "88px",
              color: "var(--color-text)",
              letterSpacing: "-0.03em",
            }}
          >
            Connect.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Collaborate.
            </span>
            {/* <br /> */}
            Create.
          </h1>

          {/* Subtitle */}
          <p
            className="mx-auto mb-10"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.3rem)",
              color: "var(--color-muted)",
              maxWidth: "640px",
              lineHeight: 1.75,
            }}
          >
            Find your perfect coding mate, exchange skills with peers, and build amazing
            projects together — your college's platform for innovation.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                fontSize: "1.05rem",
                boxShadow: "0 8px 32px rgba(var(--color-primary-rgb,99,102,241),0.35)",
              }}
            >
              Browse Projects <ArrowRight size={19} />
            </Link>
            <Link
              to="/exchanges"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                fontSize: "1.05rem",
                color: "var(--color-primary)",
                border: "2px solid var(--color-primary)",
              }}
            >
              Browse Skills <Zap size={19} />
            </Link>
          </div>

          {/* Scroll cue */}
          <div style={{ animation: "bounce 2.2s ease-in-out infinite" }} className="flex justify-center">
            <ChevronDown size={26} style={{ color: "var(--color-primary)", opacity: 0.4 }} />
          </div>
        </div>
      </section>

      {/* ── VIDEO SHOWCASE ───────────────────────────────────────────── */}
      <section
        className="w-full py-24 px-8 lg:px-20 xl:px-32"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className="text-xs font-bold uppercase mb-2"
              style={{ color: "var(--color-primary)", letterSpacing: "0.2em" }}
            >
              See It In Action
            </p>
            <h2
              className="font-black leading-tight"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "var(--color-text)" }}
            >
              Built for students,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                by students.
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
            Watch how SkillSync brings college communities together to build, learn, and grow.
          </p>
        </div>

        {/* Video card */}
        <div
          className="relative w-[80%] mx-auto overflow-hidden group cursor-pointer"
          style={{
            borderRadius: "20px",
            border: "1px solid var(--color-border)",
            boxShadow:
              "0 24px 80px rgba(0,0,0,0.12), 0 0 0 1px rgba(var(--color-primary-rgb,99,102,241),0.07)",
            aspectRatio: "16/9",
            background: "#000",
          }}
          onClick={toggleVideo}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          >
            <source src={bgvdo} type="video/webm" />
          </video>

          {/* Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.4) 100%)",
            }}
          />

          {/* LIVE badge */}
          <div
            className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
            style={{
              background: "rgba(var(--color-primary-rgb,99,102,241),0.85)",
              color: "#fff",
              backdropFilter: "blur(8px)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-white inline-block"
              style={{ animation: "pulse 1.5s ease-in-out infinite" }}
            />
            PREVIEW
          </div>

          {/* Play/Pause overlay — shows on hover */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {videoPlaying
                ? <Pause size={24} color="#fff" />
                : <Play size={24} color="#fff" fill="#fff" />
              }
            </div>
          </div>
        </div>

        {/* Caption row */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-5 gap-3">
          <p className="text-sm" style={{ color: "var(--color-muted)" }}>
            SkillSync Platform Preview · 2024 — Click video to pause/play
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-200 hover:gap-3"
            style={{ color: "var(--color-primary)" }}
          >
            Get started for free <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────── */}
      <section
        className="w-full py-14"
        style={{
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          background: "rgba(var(--color-primary-rgb,99,102,241),0.02)",
        }}
      >
        <div className="w-full px-8 lg:px-20 xl:px-32">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[var(--color-border)]">
            {[
              { icon: Target, label: "Active Projects", value: "500+" },
              { icon: Users, label: "Community Members", value: "2,000+" },
              { icon: Zap, label: "Skills Exchanged", value: "1,500+" },
              { icon: Sparkles, label: "Success Rate", value: "95%" },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center py-6 px-4">
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-3"
                    style={{ background: "rgba(var(--color-primary-rgb,99,102,241),0.1)" }}
                  >
                    <Icon size={20} style={{ color: "var(--color-primary)" }} />
                  </div>
                  <p className="text-3xl font-black mb-1" style={{ color: "var(--color-text)" }}>
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium" style={{ color: "var(--color-muted)" }}>
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────── */}
      <section className="w-full py-24 px-8 lg:px-20 xl:px-32">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase mb-3" style={{ color: "var(--color-primary)", letterSpacing: "0.2em" }}>
            Platform Features
          </p>
          <h2 className="font-black" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}>
            Why Choose SkillSync?
          </h2>
          <p className="text-lg mt-3 mx-auto" style={{ color: "var(--color-muted)", maxWidth: "520px" }}>
            Everything you need to find collaborators and build amazing projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Sparkles, title: "Smart Matching", description: "Find perfect teammates based on skills, interests, and project goals." },
            { icon: Users, title: "Vibrant Community", description: "Connect with talented peers from your college and expand your network." },
            { icon: Zap, title: "Skill Exchange", description: "Learn new skills by exchanging knowledge with others in the community." },
            { icon: Target, title: "Project Hub", description: "Post projects, find team members, and manage collaboration seamlessly." },
            { icon: Sparkles, title: "Portfolio Building", description: "Showcase your projects and contributions to build a strong portfolio." },
            { icon: Users, title: "Real Connections", description: "Build meaningful professional relationships with fellow students." },
          ].map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(var(--color-primary-rgb,99,102,241),0.03)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))" }}
                >
                  <Icon size={20} color="#fff" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--color-text)" }}>
                  {feature.title}
                </h3>
                <p className="leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section
        className="w-full py-24 px-8 lg:px-20 xl:px-32"
        style={{
          background: "rgba(var(--color-primary-rgb,99,102,241),0.03)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase mb-3" style={{ color: "var(--color-primary)", letterSpacing: "0.2em" }}>
            The Process
          </p>
          <h2 className="font-black" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}>
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { step: "01", title: "Create Profile", description: "Set up your account and showcase your skills" },
            { step: "02", title: "Browse Opportunities", description: "Explore projects and skill exchanges" },
            { step: "03", title: "Connect & Collaborate", description: "Join projects and exchange skills" },
            { step: "04", title: "Build & Grow", description: "Create amazing things together" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl p-8 transition-all duration-300 hover:shadow-lg"
              style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)" }}
            >
              <div
                className="text-5xl font-black mb-5 leading-none"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {item.step}
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: "var(--color-text)" }}>{item.title}</h3>
              <p style={{ color: "var(--color-muted)" }}>{item.description}</p>
              {idx < 3 && (
                <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight size={22} style={{ color: "var(--color-primary)", opacity: 0.35 }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <section className="w-full py-24 px-8 lg:px-20 xl:px-32">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase mb-3" style={{ color: "var(--color-primary)", letterSpacing: "0.2em" }}>
            Community Love
          </p>
          <h2 className="font-black" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}>
            What Our Community Says
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { name: "Rahul Sharma", role: "Computer Science", avatar: "RS", quote: "SkillSync helped me find amazing teammates for my final year project. We built something incredible!" },
            { name: "Priya Verma", role: "Information Technology", avatar: "PV", quote: "The skill exchange feature is fantastic. I learned React and taught Python — a total win-win!" },
            { name: "Arjun Kumar", role: "Electronics", avatar: "AK", quote: "Found my coding mate here. We've been collaborating on projects for over a year now!" },
          ].map((t, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-8 transition-all duration-300 hover:shadow-xl"
              style={{
                background: "rgba(var(--color-primary-rgb,99,102,241),0.03)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold" style={{ color: "var(--color-text)" }}>{t.name}</p>
                  <p className="text-sm" style={{ color: "var(--color-muted)" }}>{t.role}</p>
                </div>
              </div>
              <p className="italic leading-relaxed" style={{ color: "var(--color-text)", opacity: 0.85 }}>
                "{t.quote}"
              </p>
              <div className="flex gap-1 mt-5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: "var(--color-primary)" }}>★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="w-full py-28 px-8 lg:px-20 xl:px-32 relative overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "var(--color-primary)", filter: "blur(130px)", opacity: 0.1 }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "var(--color-primary-soft)", filter: "blur(130px)", opacity: 0.1 }}
        />
        <div className="relative z-10 w-full text-center">
          <p className="text-xs font-bold uppercase mb-4" style={{ color: "var(--color-primary)", letterSpacing: "0.2em" }}>
            Get Started Today
          </p>
          <h2
            className="font-black mb-5"
            style={{ fontSize: "clamp(2.2rem, 6vw, 4.5rem)", color: "var(--color-text)", lineHeight: 1.1 }}
          >
            Ready to Find Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Perfect Team?
            </span>
          </h2>
          <p className="text-lg mb-10 mx-auto" style={{ color: "var(--color-muted)", maxWidth: "480px" }}>
            Join thousands of students already collaborating on SkillSync.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                fontSize: "1.05rem",
                boxShadow: "0 8px 32px rgba(var(--color-primary-rgb,99,102,241),0.35)",
              }}
            >
              Browse Projects Now <ArrowRight size={20} />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                fontSize: "1.05rem",
                color: "var(--color-primary)",
                border: "2px solid var(--color-primary)",
              }}
            >
              Create Account <Sparkles size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer
        className="w-full py-14 px-8 lg:px-20 xl:px-32"
        style={{ borderTop: "1px solid var(--color-border)", background: "rgba(var(--color-primary-rgb,99,102,241),0.02)" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <h3
              className="text-xl font-black mb-3"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-soft))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              SkillSync
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              Connect, collaborate, and create amazing projects together.
            </p>
          </div>
          {[
            { title: "Product", links: [{ label: "Projects", to: "/projects" }, { label: "Skill Exchange", to: "/exchanges" }] },
            { title: "Community", links: [{ label: "About Us", to: "#" }, { label: "Contact", to: "#" }] },
            { title: "Legal", links: [{ label: "Privacy Policy", to: "#" }, { label: "Terms of Service", to: "#" }] },
          ].map((col, i) => (
            <div key={i}>
              <p className="font-bold mb-4 text-xs uppercase" style={{ color: "var(--color-text)", letterSpacing: "0.12em" }}>
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors hover:text-[var(--color-primary)]"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="pt-8 text-center text-sm"
          style={{ borderTop: "1px solid var(--color-border)", color: "var(--color-muted)" }}
        >
          © 2024 SkillSync. All rights reserved.
        </div>
      </footer>

      <style>{`
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(9px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default Home;