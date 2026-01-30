import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin } from "lucide-react";

interface TrainerCardProps {
  name: string;
  role: string;
  image: string;
  specialization: string;
  delay?: number;
}

export function TrainerCard({ name, role, image, specialization, delay = 0 }: TrainerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-xl bg-secondary"
    >
      {/* Image Container with overlay */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 z-10" />
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Social Icons Overlay */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 translate-x-10 group-hover:translate-x-0 transition-transform duration-300">
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <Instagram size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <Twitter size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <Linkedin size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
        <p className="text-primary font-bold uppercase text-xs tracking-widest mb-1">{specialization}</p>
        <h3 className="text-2xl font-bold font-display text-white mb-1 uppercase">{name}</h3>
        <p className="text-gray-300 text-sm">{role}</p>
      </div>
    </motion.div>
  );
}
