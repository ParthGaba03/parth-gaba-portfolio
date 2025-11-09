import React from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

// --- 1. Project Data ---
const projectData = [
  {
    title: "SmartCric - Cricket Scoring App",
    description:
      "Developed an Android app in Java and SQLite with 3 distinct user flows (registration, login, guest). Built an offline-first live scoring engine supporting 11+ scoring actions and designed 10+ Material Design screens for complete match management.",
    tags: ["Java", "SQLite", "XML", "Android Studio"],
    imageUrl: "/project-images/smartcric.jpeg", // Using local placeholder
    githubUrl: "https://github.com/ParthGaba03/Cricket-Scoring-App",
    liveUrl: null, // Set to null, button will be hidden
  },
  {
    title: "Servify Hyperlocal Marketplace",
    description:
      "Developed a full-stack marketplace with Django REST Framework + React.js. Implemented 10+ REST APIs, JWT authentication for customers/providers, and built role-based dashboards and workflows with PostgreSQL schema of 10+ tables.",
    tags: ["Django REST", "React.js", "JWT Auth", "PostgreSQL"],
    imageUrl: "/project-images/servify.png", // Using local placeholder
    githubUrl: "https://github.com/ParthGaba03/servify-marketplace",
    liveUrl: "https://servify-marketplace.vercel.app", 
  },
  {
    title: "Sweet Shop Management System",
    description:
      "Built a FastAPI + React (TypeScript) full-stack app with TDD approach. Created 10+ REST APIs and implemented secure JWT authentication for Admin/User roles. Wrote automated tests for 8+ features ensuring reliability and scalability.",
    tags: ["FastAPI", "React (TS)", "PostgreSQL", "JWT", "TDD"],
    imageUrl: "/project-images/sweetshop.png", // Using local placeholder
    githubUrl: "https://github.com/ParthGaba03/Sweet-Shop-Management-System", 
    liveUrl: "https://sweet-shop-management-system-snowy.vercel.app/login", 
  },
  {
    title: "Retrieval-Augmented Generation (RAG) Q&A Service",
    description:
      "Engineered an end-to-end RAG pipeline crawling and indexing 50+ web pages into a FAISS vector store. Built FastAPI endpoints for <100ms similarity search and integrated LLM (Ollama/Llama3) for grounded answering to prevent hallucination.",
    tags: ["Python", "FastAPI", "RAG", "Ollama", "FAISS"],
    imageUrl: "https://placehold.co/600x400/0f172a/89f0ff?text=RAG+Q%26A+Service+%7C+AI+Pipeline", // Using local placeholder
    githubUrl: "https://github.com/ParthGaba03/Rag_Service",
    liveUrl: null,
  },
  {
    title: "Cricket World Cup 2023 Analysis",
    description:
      "Analyzed 110+ players across 10 teams using 5+ key metrics. Applied K-Means Clustering to form a data-driven top-11 player roster and visualized insights in an interactive Power BI dashboard with 10+ dynamic visuals.",
    tags: ["Python", "Machine Learning", "Power BI"],
    imageUrl: "https://placehold.co/600x400/0f172a/89f0ff?text=Cricket+World+Cup+2023+Dashboard", // Using local placeholder
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "Recommendation System",
    description:
      "Leveraged predictive modeling on 4,000+ user data points to analyze disease-medication correlations. Built a Python platform that diagnoses and recommends treatments, improving predictive accuracy and user experience.",
    tags: ["Python", "ML", "Recommendation Engine"],
    imageUrl: "https://placehold.co/600x400/0f172a/89f0ff?text=Recommendation+System+%7C+ML+Model", // Using local placeholder
    githubUrl: null,
    liveUrl: null,
  },
];

// --- 2. Project Card Component ---
// --- 2. Project Card Component ---
const ProjectCard = ({ project }) => {
  return (
    <motion.div
      className="group bg-slate-800/70 backdrop-blur-sm rounded-xl overflow-hidden shadow-2xl transition-all duration-500 border border-slate-700/50 flex flex-col"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={{
        scale: 1.03,
        rotateX: 1,
        boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.5)",
      }}
    >
      {/* Image */}
      <div className="overflow-hidden h-48 md:h-56">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between flex-grow p-6">
        <div>
          <h3 className="text-2xl font-semibold mb-2 text-cyan-400 group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-400 mb-4 text-sm leading-relaxed">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium bg-slate-700 text-cyan-300 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-2">
          {project.githubUrl && project.githubUrl.trim() !== "" && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-700/70 border border-slate-600 rounded-md text-sm text-slate-200 hover:text-cyan-300 hover:border-cyan-400 transition-all duration-300"
            >
              <FiGithub className="w-4 h-4" /> Code
            </a>
          )}
          {project.liveUrl && project.liveUrl.trim() !== "" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-700/70 border border-slate-600 rounded-md text-sm text-slate-200 hover:text-cyan-300 hover:border-cyan-400 transition-all duration-300"
            >
              <FiExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};


// --- 3. Main Projects Component ---
const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32">
      <h2 className="text-4xl font-bold text-center mb-16 text-cyan-400">
        My Key Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projectData.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;