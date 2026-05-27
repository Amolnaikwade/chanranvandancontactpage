import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative h-[70vh] flex items-center justify-center text-white">
      <img
        src="https://images.unsplash.com/photo-1609137144813-7d9921338f24"
        className="absolute w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-center px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Let’s Connect & Create Impact
        </h1>

        <p className="mb-6">
          Support, volunteer, or partner with us.
        </p>

        <div className="flex gap-4 justify-center">
          <button className="bg-primary px-6 py-3 rounded-lg">
            Get In Touch
          </button>
          <button className="border px-6 py-3 rounded-lg">
            Donate Now
          </button>
        </div>
      </motion.div>
    </div>
  );
}