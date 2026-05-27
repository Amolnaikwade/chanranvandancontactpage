import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <div className="grid md:grid-cols-2 gap-10 p-10 bg-gray-50">

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4">Send Message</h2>

        <input className="w-full p-3 rounded-lg border" placeholder="Full Name" />
        <input className="w-full p-3 rounded-lg border" placeholder="Email" />
        <input className="w-full p-3 rounded-lg border" placeholder="Phone" />
        <textarea className="w-full p-3 rounded-lg border h-32" placeholder="Message"></textarea>

        <button className="bg-primary text-white px-6 py-3 rounded-lg w-full">
          Send Message
        </button>
      </motion.form>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center"
      >
        <div>
          <h2 className="text-2xl font-bold mb-4">Why Reach Out?</h2>
          <ul className="space-y-2">
            <li>✔ Start a campaign</li>
            <li>✔ Volunteer opportunities</li>
            <li>✔ Donation queries</li>
            <li>✔ Partnerships</li>
          </ul>
        </div>
      </motion.div>

    </div>
  );
}