import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <div className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-6">What People Say</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {["Amazing work!", "Very transparent!", "Life changing!"].map(
          (text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              className="p-6 shadow rounded-lg"
            >
              <p>"{text}"</p>
            </motion.div>
          )
        )}
      </div>
    </div>
  );
}