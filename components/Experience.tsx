import Image from "next/image";

export default function Experience() {
  return (
    <section
      id="experience"
      className="text-slate-900 py-16 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-6xl font-bold mb-12 text-slate-900">
          Professional Experience
        </h2>

        <div className="space-y-6">
{/* INTERN */}
<div className="border border-slate-400/60 rounded-2xl p-8 bg-white/70 backdrop-blur-sm hover:bg-white/90 transition flex gap-6">

  {/* LOGO */}
 <div className="w-30 h-30 flex-shrink-0">
  <Image
    src="/images/Mactech.png"
    alt="Mactech Automation Solutions"
    width={200}
    height={200}
    className="rounded-lg object-contain"
  />
</div>

  {/* TEXT */}
  <div>

    <h3 className="text-4xl font-semibold text-slate-900">
      Automation Engineering Intern
    </h3>

    <p className="text-2xl text-slate-500 mt-2">
      Mactech Automation Solutions
    </p>

    <p className="text-xl text-slate-400 mt-1">
      Jeddah, Saudi Arabia | 07/2026 – 08/2026
    </p>

    <p className="text-slate-600 text-3xl leading-10 mt-6">
     Completed practical training in industrial automation, working with Siemens TIA Portal, S7-1500 PLCs, and ET 200SP distributed I/O systems. Programmed and simulated PLC control applications using LAD and Function Block programming, handling both digital and analog I/O. Configured PROFINET communication and hardware, developed HMI applications, and implemented PID control for process automation. Gained practical experience using TIA Portal monitoring and diagnostic tools to test PLC programs, troubleshoot faults, and validate system operation.
    </p>

  </div>
</div>

          {/* INTERN */}
          <div className="border border-slate-400/60 rounded-2xl p-8 bg-white/70 backdrop-blur-sm hover:bg-white/90 transition flex gap-6">

            {/* LOGO */}
            <div className="w-16 h-16 flex-shrink-0">
              <Image
                src="/images/hiryo.jpg"
                alt="Hiryo"
                width={64}
                height={64}
                className="rounded-lg object-contain"
              />
            </div>

            {/* TEXT */}
            <div>

              <h3 className="text-4xl font-semibold text-slate-900">
                Mechatronics Engineer Intern
              </h3>

              <p className="text-2xl text-slate-500 mt-2">
                Hiryo
              </p>

              <p className="text-xl text-slate-400 mt-1">
                Cairo, Egypt | 02/2026 – 07/2026
              </p>

              <p className="text-slate-600 text-3xl leading-10 mt-6">
                Conducted research and development for a Bluetooth-based safety device built around an nRF52 BLE microcontroller. My work involved researching the system requirements, designing a prototype PCB, and developing and testing embedded firmware to support button-triggered emergency alerts and continuous Bluetooth beacon location updates. I also worked on integrating the device with the company's React Native mobile application, which enabled emergency notifications and location sharing between the phone and the beacon. The project involved combining embedded hardware, firmware development, Bluetooth Low Energy communication, and mobile application integration to create an interconnected safety and location-tracking solution.
              </p>

            </div>
          </div>

          {/* LAB ASSISTANT */}
          <div className="border border-slate-400/60 rounded-2xl p-8 bg-white/70 backdrop-blur-sm hover:bg-white/90 transition flex gap-6">

            {/* LOGO */}
            <div className="w-16 h-16 flex-shrink-0">
              <Image
                src="/images/giu.png"
                alt="GIU"
                width={64}
                height={64}
                className="rounded-lg object-contain"
              />
            </div>

            {/* TEXT */}
            <div>

              <h3 className="text-4xl font-semibold text-slate-900">
                Physics Lab Assistant
              </h3>

              <p className="text-2xl text-slate-500 mt-2">
                German International University
              </p>

              <p className="text-xl text-slate-400 mt-1">
                Cairo, Egypt | 02/2024 – 06/2024
              </p>

              <p className="text-slate-600 text-3xl leading-10 mt-6">
                Conducted hands-on laboratory supervision and technical guidance,
                assisting students in experimental procedures and the practical
                application of theoretical physics concepts.
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}