import { motion } from "framer-motion";

export default function MapSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="p-10"
    >
      <h2 className="text-3xl font-bold text-center mb-6">
        Find Us Here
      </h2>

      <iframe
        className="w-full h-[400px] rounded-lg"
        src="https://maps.google.com/maps?q=Varanasi&t=&z=13&ie=UTF8&iwloc=&output=embed"
      ></iframe>
    </motion.div>
  );
}