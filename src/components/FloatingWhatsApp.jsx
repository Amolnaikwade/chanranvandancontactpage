import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/916390658852"
      target="_blank"
      rel="noopener noreferrer"
      
      // Initial animation
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}

      // Floating style
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Pulse animation */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="bg-green-500 p-4 rounded-full shadow-lg"
      >
        {/* WhatsApp Icon */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="WhatsApp"
          className="w-8 h-8"
        />
      </motion.div>
    </motion.a>
  );
}