import { motion } from "framer-motion";
import { ArrowRight, Zap, Mail, BarChart3, Calendar, Users, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroDashboard from "@/assets/hero-dashboard.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const features = [
  {
    icon: Calendar,
    title: "Campaign Management",
    description: "Schedule and publish across Facebook, Instagram, LinkedIn, Twitter/X, and Reddit from one dashboard.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Drag-and-drop email builder, automation workflows, A/B testing, and detailed analytics.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Content",
    description: "Generate platform-specific content, subject lines, and images with customizable tone and style.",
  },
  {
    icon: Zap,
    title: "Smart Automation",
    description: "Cron jobs, webhooks, behavior triggers, and visual workflow builder with conditions and delays.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Role-based access, approval workflows, activity logs, and email-based team invitations.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Track impressions, engagement, conversions, email metrics, and ROI across all platforms.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    description: "For individuals and small teams",
    features: ["3 social accounts", "1,000 email subscribers", "Basic analytics", "AI content generation", "Email support"],
  },
  {
    name: "Professional",
    price: "$79",
    popular: true,
    description: "For growing businesses",
    features: ["10 social accounts", "10,000 email subscribers", "Advanced analytics", "A/B testing", "Team collaboration (5 seats)", "Priority support"],
  },
  {
    name: "Enterprise",
    price: "$199",
    description: "For large organizations",
    features: ["Unlimited social accounts", "100,000 email subscribers", "Custom analytics", "White-label branding", "Unlimited team seats", "Dedicated support", "API access"],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Catalyst</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/auth">Log in</Link>
            </Button>
            <Button variant="hero" size="sm" asChild>
              <Link to="/auth?tab=signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero pt-32 pb-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
        </div>
        <div className="container relative mx-auto px-6">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                <Sparkles className="h-3 w-3" /> AI-Powered Marketing Platform
              </span>
            </motion.div>
            <motion.h1
              className="mt-6 text-4xl font-black leading-tight tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ color: "hsl(210, 40%, 98%)" }}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
            >
              Your marketing,{" "}
              <span className="text-gradient-primary">supercharged</span>
            </motion.h1>
            <motion.p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "hsl(220, 10%, 60%)" }}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
            >
              Manage social media, automate emails, and generate AI-powered content — all from one platform. Save time, increase engagement, and drive results.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
            >
              <Button variant="hero" size="lg" asChild>
                <Link to="/auth?tab=signup">
                  Start Free Trial <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href="#features">See Features</a>
              </Button>
            </motion.div>
          </div>
          <motion.div
            className="mx-auto mt-16 max-w-5xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="overflow-hidden rounded-xl border border-primary/10 shadow-glow">
              <img src={heroDashboard} alt="Catalyst Dashboard - Social media analytics and campaign management" className="w-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything you need to <span className="text-gradient-primary">grow</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              One platform to manage your entire marketing stack.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-border bg-muted/50 py-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free, scale as you grow. No hidden fees.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`relative rounded-xl border p-8 ${
                  plan.popular
                    ? "border-primary bg-card shadow-glow"
                    : "border-border bg-card shadow-card"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-card-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-card-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <Button
                  variant={plan.popular ? "hero" : "outline"}
                  className="mt-6 w-full"
                  asChild
                >
                  <Link to="/auth?tab=signup">Get Started</Link>
                </Button>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "hsl(210, 40%, 98%)" }}>
            Ready to supercharge your marketing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg" style={{ color: "hsl(220, 10%, 60%)" }}>
            Join thousands of marketers who use Catalyst to save time and drive results.
          </p>
          <Button variant="hero" size="lg" className="mt-8" asChild>
            <Link to="/auth?tab=signup">
              Start Your Free Trial <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-primary">
              <Zap className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Catalyst</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 Catalyst. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
