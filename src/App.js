import { motion } from "framer-motion";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-gray-950/70 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold text-blue-400">Fission</h1>
        <ul className="hidden md:flex gap-8 text-lg">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">Services</li>
          <li className="hover:text-blue-400 cursor-pointer">Work</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>
        <button className="bg-blue-500 px-4 py-2 rounded-lg text-white hover:bg-blue-600 transition">
          Let’s Talk
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 pt-32 md:pt-40">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            We Build <span className="text-blue-400">Digital Experiences</span>
          </h2>
          <p className="mt-6 text-lg text-gray-300">
            Transforming your ideas into world-class design & technology.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="bg-blue-500 px-6 py-3 rounded-lg text-white text-lg hover:bg-blue-600 transition">
              Get Started
            </button>
            <button className="border border-gray-500 px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right Content - Animated Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center mt-10 md:mt-0"
        >
          <img
            src="https://picsum.photos/500/400?random=10"
            alt="Hero Visual"
            className="w-[400px] md:w-[500px] rounded-2xl shadow-lg"
          />
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="px-10 md:px-20 py-20 bg-gray-900">
        <h3 className="text-4xl font-bold text-center mb-12">
          Our <span className="text-blue-400">Services</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "UI/UX Design", desc: "Clean, modern, user-focused design solutions." },
            { title: "Web Development", desc: "High-performance, responsive, scalable websites." },
            { title: "Brand Strategy", desc: "Unique brand identity and digital strategy." },
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-blue-500/20 transition"
            >
              <h4 className="text-2xl font-semibold mb-4 text-blue-400">{service.title}</h4>
              <p className="text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Work Showcase Section */}
      <section className="px-10 md:px-20 py-20 bg-gray-950">
        <h3 className="text-4xl font-bold text-center mb-12">
          Our <span className="text-blue-400">Work</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "https://picsum.photos/600/400?random=1",
            "https://picsum.photos/600/400?random=2",
            "https://picsum.photos/600/400?random=3",
            "https://picsum.photos/600/400?random=4",
            "https://picsum.photos/600/400?random=5",
            "https://picsum.photos/600/400?random=6",
          ].map((url, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              <img
                src={url}
                alt={`Work ${i + 1}`}
                className="w-full h-60 object-cover"
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
