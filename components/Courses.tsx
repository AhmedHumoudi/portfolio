
const certificates = [
  {
    title: "PLC Programming",
    description:
      "Hands-on training in classic control, Siemens S7-1200 PLC programming, Ladder Logic, Factory I/O, and electric motor drives.",
    provider: "HA Consulting Group | Practical Training",
    file: "/images/HA Consulting Group PLC Course.pdf",
  },
  
  {
    title: "Industrial Robotics",
    description:
      "Forward and inverse kinematics, coordinate transformations, path planning, trajectory generation, robot dynamics, and motion control.",
    provider: "Fabrizio Frigeni, Udemy | Online Course",
    file: "/images/Industrial Robots Certificate.pdf",
  },
  {
    title: "Modern Robotics: Foundations of Robot Motion",
    description:
      "Robot configurations, degrees of freedom, configuration space, rigid-body motion, and spatial velocity representations.",
    provider: "Northwestern University, Coursera | Online Course",
    file: "/images/rob.pdf",
  },
  {
    title: "Introduction to Artificial Intelligence",
    description:
      "Fundamentals of artificial intelligence, machine learning, deep learning, neural networks, and AI applications.",
    provider: "IBM, Coursera | Online Course",
    file: "/images/ai.pdf",
  },
  {
    title: "MATLAB, Simulink, and Reinforcement Learning Onramps",
    description:
      "MATLAB programming, dynamic system modeling and simulation, and reinforcement learning agents, environments, and training.",
    provider: "MathWorks | Online Training",
    file: "/images/rl.pdf",
  },
];

export default function Courses() {
  return (
    <section id="courses" className="text-slate-900 py-16 px-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-6xl font-bold mb-12 text-slate-900">
          Courses & Certificates
        </h2>

        <div className="space-y-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="border border-slate-400/60 rounded-2xl p-8 bg-white/70 backdrop-blur-sm hover:bg-white/90 transition"
            >
              <h3 className="text-4xl font-semibold text-slate-900">
                {cert.title}
              </h3>

              <p className="text-slate-600 text-3xl leading-10 mt-4">
                {cert.description}
              </p>

              <p className="text-slate-500 text-xl mt-4">
                {cert.provider}
              </p>

              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 px-6 py-3 text-xl border border-slate-400 rounded-xl bg-white/60 hover:bg-slate-800 hover:text-white hover:border-slate-800 transition"
              >
                View Certificate (PDF)
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
