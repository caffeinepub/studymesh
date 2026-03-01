import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  Brain,
  Loader2,
  LogIn,
  MessageSquare,
  ShieldCheck,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  {
    icon: Zap,
    title: "Instant Help",
    desc: "Post problems and get solutions from peers within minutes, any time of day.",
  },
  {
    icon: Users,
    title: "Department Groups",
    desc: "Join groups organized by engineering department and academic subject area.",
  },
  {
    icon: Trophy,
    title: "Earn Tokens",
    desc: "Get rewarded with tokens when your solution is voted correct by the community.",
  },
  {
    icon: ShieldCheck,
    title: "Community Verified",
    desc: "Answers reach 3 votes before payout is triggered — quality is guaranteed.",
  },
];

const stats = [
  { value: "8", label: "Study Groups" },
  { value: "50+", label: "Sample Problems" },
  { value: "100", label: "Starting Tokens" },
  { value: "24/7", label: "Peer Support" },
];

export function LandingPage() {
  const { identity, login, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-mesh overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/generated/studymesh-logo-transparent.dim_200x200.png"
              alt="StudyMesh"
              className="w-8 h-8 object-contain"
            />
            <span className="font-display font-bold text-xl tracking-tight">
              Study<span className="gradient-text">Mesh</span>
            </span>
          </div>
          <Button
            onClick={login}
            disabled={isLoggingIn || isInitializing}
            size="sm"
            className="bg-primary text-primary-foreground glow-teal"
          >
            {isLoggingIn ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <LogIn className="h-4 w-4 mr-2" />
            )}
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4">
        {/* Background image */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src="/assets/generated/hero-mesh-network.dim_1200x600.jpg"
            alt=""
            className="absolute top-0 right-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-8">
                <Brain className="h-4 w-4" />
                <span>Engineering Peer Assistance Platform</span>
              </div>

              <h1 className="font-display text-5xl sm:text-7xl font-black tracking-tight mb-6 leading-none">
                Solve Together.{" "}
                <span className="gradient-text">Earn Together.</span>
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                StudyMesh connects engineering students across departments for
                real-time problem solving. Post a challenge, collect solutions,
                vote for the best — and get paid for being right.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={login}
                  disabled={isLoggingIn || isInitializing}
                  className="bg-primary text-primary-foreground glow-teal text-lg px-8 py-6 h-auto font-semibold"
                >
                  {isLoggingIn || isInitializing ? (
                    <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                  ) : (
                    <LogIn className="h-5 w-5 mr-3" />
                  )}
                  {isLoggingIn ? "Signing In..." : "Join StudyMesh"}
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 h-auto border-border/60"
                  onClick={() =>
                    document
                      .getElementById("features")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <MessageSquare className="h-5 w-5 mr-3" />
                  Learn More
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20 max-w-2xl mx-auto"
          >
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="text-center p-4 rounded-xl bg-secondary/40 border border-border/60"
              >
                <div className="font-display text-3xl font-black gradient-text-gold">
                  {value}
                </div>
                <div className="text-muted-foreground text-sm mt-1">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-black mb-4">
              How <span className="gradient-text">StudyMesh</span> Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A simple, transparent system that rewards genuine knowledge
              sharing.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How payout works */}
      <section className="py-24 px-4 bg-secondary/20 border-y border-border/40">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl font-black mb-6">
              Fair. Transparent.{" "}
              <span className="gradient-text-gold">Rewarding.</span>
            </h2>
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              {[
                {
                  step: "01",
                  title: "Post a Problem",
                  desc: "Set a token bounty for your problem. Funds are held securely.",
                },
                {
                  step: "02",
                  title: "Community Votes",
                  desc: "Peers review and vote on submitted solutions. 3 votes = accepted.",
                },
                {
                  step: "03",
                  title: "Midnight Payout",
                  desc: "Correct solvers receive the full bounty. Wrong answers get nothing.",
                },
              ].map(({ step, title, desc }) => (
                <div
                  key={step}
                  className="glass-card rounded-2xl p-6 text-left"
                >
                  <div className="font-mono-code text-4xl font-black gradient-text-gold opacity-60 mb-4">
                    {step}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">
                    {title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-12 glow-teal"
          >
            <h2 className="font-display text-4xl font-black mb-4">
              Ready to start learning{" "}
              <span className="gradient-text">together?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Join StudyMesh today for just 10 tokens. You start with 100 tokens
              free.
            </p>
            <Button
              size="lg"
              onClick={login}
              disabled={isLoggingIn}
              className="bg-primary text-primary-foreground glow-teal px-10 py-6 h-auto text-lg font-semibold"
            >
              {isLoggingIn ? (
                <Loader2 className="h-5 w-5 mr-3 animate-spin" />
              ) : (
                <LogIn className="h-5 w-5 mr-3" />
              )}
              Get Started — Free
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-4 text-center text-muted-foreground text-sm">
        <p>
          © {new Date().getFullYear()}. Built with ❤ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="text-primary hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
