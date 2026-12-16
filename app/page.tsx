import {
  ShieldCheck,
  Server,
  BrainCircuit,
  Terminal,
  Blocks,
  Briefcase,
  Calendar,
  Mail,
  ExternalLink,
  FolderGit2,
  Cpu,
} from "lucide-react";

export default function Home() {
  const experiences = [
    {
      role: "Cybersecurity Engineer",
      company: "EUROAPI",
      period: "Sept 2025 – Sept 2026",
      location: "France",
      achievements: [
        "Security by Design & Architecture: Integrated security requirements from early design stages and contributed to technical architecture reviews.",
        "Governance & Compliance (NIS2 / ISO 27001): Deployed and administered CISO Assistant to streamline risk analysis and regulatory tracking.",
        "Defense in Depth (OT/IT): Automated deployment of USB decontamination stations (Station Blanche) and network compartmentalization.",
        "Documentation & Awareness: Authored technical security standards and led stakeholder awareness workshops.",
      ],
    },
    {
      role: "Systems & Automation Developer",
      company: "PowiDian Energy",
      period: "May 2025 – Sept 2025",
      location: "Tours, France",
      achievements: [
        "Isolated Architecture (Sandboxing): Designed compartmentalized virtualized environments on embedded Linux for secure workload execution.",
        "Hardening & Least Privilege: Hardened Linux services, managed secrets/permissions, and built POSIX shell/BusyBox automation scripts.",
      ],
    },
    {
      role: "Engineering Intern",
      company: "Enel Colombia",
      period: "Feb 2024 – Jul 2024",
      location: "Bogotá, Colombia",
      achievements: [
        "Systems Engineering: Analyzed and optimized engineering workflows to improve operational efficiency across energy infrastructure projects.",
        "Technical Documentation: Conducted architecture research to support systems integration.",
      ],
    },
    {
      role: "System Engineering Intern (AI/Data)",
      company: "Universidad Nacional de Colombia",
      period: "Aug 2023 – Feb 2024",
      location: "Bogotá, Colombia",
      achievements: [
        "HORUS UNAL Project: Extracted, processed, and visualized scientific datasets using Python, Django, and Docker.",
        "AI Integration: Trained machine learning models to classify and analyze academic publications.",
      ],
    },
    {
      role: "Front-end Developer",
      company: "Siigo",
      period: "Feb 2023 – Jul 2023",
      location: "Bogotá, Colombia",
      achievements: [
        "Modular Interfaces: Built React micro-frontends within a Dockerized environment for enterprise SaaS applications.",
        "Quality Assurance: Integrated unit testing achieving 90% functional coverage via SonarQube.",
      ],
    },
  ];

  const projects = [
    {
      title: "iSecure — Multi-Agent Cyber Simulation & Evaluation",
      stack: "Python · CrewAI · Ollama · Pydantic",
      period: "2026 – Present",
      description:
        "Autonomous multi-agent orchestration engine (Red / Blue / Evaluator) running local LLMs via Ollama with vector memory, strict Pydantic JSON validation, and token telemetry.",
      github: "https://github.com/jotorress/iSecure",
    },
    {
      title: "Secure Application Architecture & IAM / RBAC",
      stack: "React · Node.js · PostgreSQL · OWASP Top 10",
      period: "2026",
      description:
        "Full-stack web architecture implementing fine-grained Role-Based Access Control (RBAC), hardened authentication flows, and a complete OWASP Top 10 security audit.",
      github: "https://github.com/jotorress",
    },
    {
      title: "LLM Fine-Tuning & Robustness Evaluation",
      stack: "HuggingFace · Python · PyTorch · LLaMA",
      period: "2024",
      description:
        "Domain adaptation of open-weight language models (LLaMA) using Transformers and automated evaluation protocols for output reliability.",
      github: "https://github.com/jotorress",
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden font-sans">
      <div className="fixed top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[150px] pointer-events-none" />

      {/* HERO */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium mb-6">
          <Cpu className="w-4 h-4" />
          <span>Available for CDI · Paris / Île-de-France</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 mb-6">
          Jonathan Torres Sarmiento
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-8">
          Cybersecurity & AI Engineer · Security by Design & Agentic Systems
        </h2>
        <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-3xl">
          Dual-degree engineer (INSA Centre Val de Loire & UNAL) operating at the intersection of{" "}
          <strong className="text-gray-200">cybersecurity</strong> and{" "}
          <strong className="text-gray-200">artificial intelligence</strong>. From designing secure
          architectures (Zero Trust, IAM/RBAC, NIS2/ISO 27001) to building local multi-agent and
          LLM/RAG pipelines. Trilingual in English, French, and Spanish.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition duration-300"
          >
            Featured Projects
          </a>
          <a
            href="#experience"
            className="px-8 py-3 rounded-full border border-gray-700 hover:border-gray-400 transition duration-300 backdrop-blur-sm bg-white/5"
          >
            View Experience
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-cyan-500/40 text-cyan-300 hover:border-cyan-400 transition duration-300 backdrop-blur-sm bg-cyan-500/5"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* TECHNICAL DOMAINS */}
      <section id="domains" className="relative z-10 px-4 py-24 max-w-7xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-bold mb-16 text-center">Core Expertise</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm group">
            <ShieldCheck className="w-10 h-10 text-cyan-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-xl font-semibold mb-3 text-gray-100">Security by Design & IAM</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Integrating <strong>Zero Trust</strong>, defense in depth, <strong>IAM/RBAC</strong>,
              and <strong>OWASP Top 10</strong> controls across APIs and enterprise architectures.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 backdrop-blur-sm group">
            <BrainCircuit className="w-10 h-10 text-indigo-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-xl font-semibold mb-3 text-gray-100">Data & Agentic AI</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Architecting local <strong>LLM</strong>, <strong>RAG</strong>, and{" "}
              <strong>Multi-Agent</strong> workflows with <strong>CrewAI, Ollama, Pydantic</strong>,
              and <strong>HuggingFace</strong>.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group">
            <Server className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-xl font-semibold mb-3 text-gray-100">Cloud, DevSecOps & Infra</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Securing and automating infrastructure with <strong>AWS, GCP, Docker, Kubernetes</strong>,
              Linux hardening, Proxmox, and firewalling.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-sm group">
            <Blocks className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-xl font-semibold mb-3 text-gray-100">Governance & Compliance</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Regulatory alignment with <strong>ISO 27001, NIS2, GDPR</strong>, and EBIOS risk
              assessments using <strong>CISO Assistant</strong>.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-rose-500/50 transition-all duration-300 backdrop-blur-sm group">
            <Terminal className="w-10 h-10 text-rose-400 mb-6 group-hover:scale-110 transition-transform" />
            <h4 className="text-xl font-semibold mb-3 text-gray-100">OT/IT & Offensive Security</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Industrial network segmentation, <strong>Station Blanche</strong> deployment,
              sandboxing, and automated vulnerability evaluation.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="relative z-10 px-4 py-24 max-w-6xl mx-auto border-t border-white/10">
        <div className="flex items-center gap-4 mb-16 justify-center">
          <FolderGit2 className="w-8 h-8 text-cyan-400" />
          <h3 className="text-3xl md:text-4xl font-bold">Featured Projects</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  {project.period}
                </span>
                <h4 className="text-xl font-bold text-gray-100 mt-2 mb-2">{project.title}</h4>
                <p className="text-xs font-mono text-indigo-300 mb-4">{project.stack}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.description}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative z-10 px-4 py-24 max-w-4xl mx-auto border-t border-white/10">
        <div className="flex items-center gap-4 mb-16 justify-center">
          <Briefcase className="w-8 h-8 text-cyan-400" />
          <h3 className="text-3xl md:text-4xl font-bold">Professional Experience</h3>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-0">
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2"></div>

              <div
                className={`md:flex items-center justify-between w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#030712] transform -translate-x-[7px] md:-translate-x-1/2 mt-1.5 md:mt-0 z-10"></div>

                <div className="md:w-[45%] mb-8 md:mb-0">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 backdrop-blur-sm">
                    <span className="flex items-center gap-2 text-cyan-400 text-sm font-semibold mb-2">
                      <Calendar className="w-4 h-4" /> {exp.period}
                    </span>
                    <h4 className="text-xl font-bold text-gray-100">{exp.role}</h4>
                    <p className="text-gray-400 font-medium mb-4">
                      {exp.company} — {exp.location}
                    </p>
                    <ul className="space-y-2">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm flex items-start">
                          <span className="text-cyan-500 mr-2 mt-1">•</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 px-4 py-20 bg-black/40 border-t border-white/10 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Let&apos;s Connect</h3>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Currently open to Cybersecurity & AI Engineering opportunities (CDI) in Paris /
            Île-de-France. Whether you have a role in mind or want to discuss Security by Design and
            agentic architectures, feel free to reach out.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a
              href="mailto:jonathantorres.france@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5 text-cyan-400" />
              <span>jonathantorres.france@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/jonathan-ts/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-[#0A66C2]/20 hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              <span>LinkedIn</span>
              <ExternalLink className="w-4 h-4 ml-1 opacity-50" />
            </a>

            <a
              href="https://github.com/jotorress"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7a4.6 4.6 0 0 0-1.39-3.23 4.2 4.2 0 0 0-.1-3.2s-1.1-.35-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.15 5.4 3.15a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.9 9.9c0 5.6 3.35 6.65 6.5 7a4.8 4.8 0 0 0-1 3.03V22"></path>
                <path d="M9 18c-3.14 1.1-5-1.3-5-1.3"></path>
              </svg>
              <span>GitHub</span>
              <ExternalLink className="w-4 h-4 ml-1 opacity-50" />
            </a>
          </div>

          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Jonathan Torres Sarmiento. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </section>
    </main>
  );
}