import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function ContactCards() {
  const cards = [
    { title: "Visit Us", value: "Varanasi, UP" },
    { title: "Call Us", value: "+91 63906 58852" },
    { title: "Email", value: "support@charanvandan.com" },
    { title: "WhatsApp", value: "Chat instantly" },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="grid md:grid-cols-4 gap-6 p-8"
    >
      {cards.map((card, i) => (
        <motion.div
          key={i}
          variants={item}
          className="p-6 rounded-xl shadow hover:shadow-lg text-center"
        >
          <h3 className="font-bold text-lg mb-2">{card.title}</h3>
          <p>{card.value}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}