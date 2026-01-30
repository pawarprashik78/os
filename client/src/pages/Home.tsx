import { 
  Dumbbell, 
  Users, 
  Award, 
  Clock, 
  Check, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram,
  ShieldCheck,
  Zap,
  HeartPulse,
  Trophy,
  Utensils,
  Twitter
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SectionHeader } from "@/components/SectionHeader";
import { FeatureCard } from "@/components/FeatureCard";
import { TrainerCard } from "@/components/TrainerCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent z-10" />
          <img 
            src="/images/hero-gym.jpg" 
            alt="Gym Background" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-20 pt-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] mb-4 text-sm md:text-base animate-pulse">
              Best Unisex Gym in Town
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-display uppercase leading-[0.9] mb-6 text-white text-shadow">
              Transform <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Your Body.</span><br/>
              <span className="text-primary text-glow">Transform</span> <br/>
              Your Life.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl font-light">
              Experience world-class equipment, expert guidance, and a supportive community at OS Fitness. Your journey to greatness starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-6 text-lg uppercase tracking-wide shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all transform hover:-translate-y-1"
              >
                Join Now
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-8 py-6 text-lg uppercase tracking-wide transition-all"
              >
                Book Free Trial
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
              <div className="relative z-10">
                <SectionHeader title="About OS Fitness" centered={false} />
                <p className="text-lg text-gray-400 mb-6 leading-relaxed">
                  OS Fitness is more than just a gym; it's a sanctuary for transformation. We are a modern unisex facility dedicated to helping you achieve your strength, fat loss, and muscle gain goals.
                </p>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  Whether you are a beginner taking your first step or an experienced athlete pushing your limits, we provide the professional guidance, advanced equipment, and motivating environment you need to succeed.
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {[
                    "Certified Trainers",
                    "Modern Equipment",
                    "Personal Training",
                    "Diet Guidance"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-white font-medium uppercase tracking-wide">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-secondary/50 rounded-xl border-l-4 border-primary">
                  <div className="flex items-start gap-4">
                    <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
                    <div>
                      <h4 className="text-white font-bold uppercase mb-1">Safe Environment</h4>
                      <p className="text-sm text-gray-400">We prioritize a safe, comfortable, and respectful environment for both men and women.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Happy Members", value: "500+", icon: Users },
                { label: "Transformations", value: "50+", icon: Zap },
                { label: "Awards Won", value: "10+", icon: Trophy },
                { label: "Years Service", value: "5+", icon: Clock },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-secondary p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5 hover:border-primary/50 transition-colors group"
                >
                  <stat.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-1 font-display">{stat.value}</h3>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs / Services Section */}
      <section id="programs" className="py-24 bg-secondary/30 relative clip-path-slant">
        <div className="container mx-auto px-4 pb-20">
          <SectionHeader 
            title="What We Provide" 
            subtitle="Comprehensive fitness solutions tailored to your unique goals and needs." 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Dumbbell}
              title="Weight Training"
              description="Build strength and muscle mass with our extensive range of free weights and machines."
              delay={0}
            />
            <FeatureCard 
              icon={HeartPulse}
              title="Cardio Fitness"
              description="Boost endurance and heart health with top-tier treadmills, ellipticals, and cycles."
              delay={0.1}
            />
            <FeatureCard 
              icon={Zap}
              title="Fat Loss Program"
              description="Scientifically designed high-intensity interval training to burn fat effectively."
              delay={0.2}
            />
            <FeatureCard 
              icon={Utensils}
              title="Diet Plans"
              description="Personalized nutrition guidance to fuel your workouts and maximize results."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="Expert Trainers" 
            subtitle="Meet the professionals who will guide you every step of the way."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <TrainerCard 
              name="Alex Johnson"
              role="Head Coach"
              specialization="Strength & Conditioning"
              image="/images/trainer-male.jpg"
              delay={0}
            />
            <TrainerCard 
              name="Sarah Williams"
              role="Senior Trainer"
              specialization="Fat Loss & Functional Training"
              image="/images/trainer-female.jpg"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <SectionHeader title="Gym Gallery" subtitle="Take a peek inside our world-class facility." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="md:col-span-2 md:row-span-2 rounded-xl overflow-hidden relative group"
            >
              <img src="/images/gallery-weights.jpg" alt="Weights Area" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold uppercase tracking-widest border border-white px-4 py-2">Weights Zone</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="rounded-xl overflow-hidden relative group"
            >
              <img src="/images/gallery-cardio.jpg" alt="Cardio Area" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold uppercase tracking-widest border border-white px-4 py-2">Cardio</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="rounded-xl overflow-hidden relative group bg-zinc-800 flex items-center justify-center"
            >
              {/* Fallback pattern since we only have 2 gallery images provided in prompt */}
              <div className="text-center p-4">
                 <Dumbbell className="w-12 h-12 text-zinc-600 mx-auto mb-2" />
                 <span className="text-zinc-500 font-display uppercase">Functional Area</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="rounded-xl overflow-hidden relative group bg-zinc-800 flex items-center justify-center"
            >
              <div className="text-center p-4">
                 <Users className="w-12 h-12 text-zinc-600 mx-auto mb-2" />
                 <span className="text-zinc-500 font-display uppercase">Group Studio</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader title="Membership Plans" subtitle="Choose the plan that fits your lifestyle." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Basic", 
                price: "$29", 
                features: ["Gym Access", "Cardio + Weights", "Locker Access", "General Support"],
                highlight: false
              },
              { 
                name: "Standard", 
                price: "$49", 
                features: ["All Basic Features", "Personal Diet Plan", "Trainer Guidance", "Body Composition Analysis"],
                highlight: true
              },
              { 
                name: "Premium", 
                price: "$89", 
                features: ["All Standard Features", "1-on-1 Personal Training", "Custom Diet & Supplement Plan", "Priority Support"],
                highlight: false
              }
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-8 rounded-2xl border ${plan.highlight ? "bg-secondary border-primary shadow-2xl shadow-primary/10 transform md:-translate-y-4" : "bg-background border-border hover:border-primary/50"} transition-all duration-300 flex flex-col`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-white uppercase font-display mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-primary mb-6">{plan.price}<span className="text-base text-gray-500 font-normal">/mo</span></div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={scrollToContact}
                  className={`w-full font-bold uppercase tracking-wide ${plan.highlight ? "bg-primary hover:bg-primary/90" : "bg-white/10 hover:bg-white/20"}`}
                >
                  Choose Plan
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <SectionHeader title="Contact Us" subtitle="Ready to start? Get in touch with us today." />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-background p-8 rounded-xl border border-border">
                <h3 className="text-2xl font-bold text-white font-display uppercase mb-6">Visit Us</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase mb-1">Location</h4>
                      <p className="text-gray-400">OS Fitness, Main Road,<br/>Near City Center</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase mb-1">Call Us</h4>
                      <p className="text-gray-400">+1 234 567 8900</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase mb-1">Email</h4>
                      <p className="text-gray-400">info@osfitness.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-background p-8 rounded-xl border border-border">
                <h3 className="text-2xl font-bold text-white font-display uppercase mb-4">Opening Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400">
                    <span>Monday - Saturday</span>
                    <span className="text-white font-bold">5:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Sunday</span>
                    <span className="text-white font-bold">7:00 AM - 1:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-background p-8 rounded-xl border border-border shadow-2xl">
              <h3 className="text-2xl font-bold text-white font-display uppercase mb-6">Join The Club</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center transform -skew-x-12">
                <Dumbbell className="text-white w-5 h-5 skew-x-12" />
              </div>
              <span className="text-xl font-bold font-display uppercase text-white">
                OS <span className="text-primary">Fitness</span>
              </span>
            </div>

            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Mail /></a>
            </div>
          </div>
          
          <div className="text-center text-gray-600 text-sm border-t border-gray-900 pt-8">
            <p>&copy; {new Date().getFullYear()} OS Fitness. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
