// src/components/Skills.jsx

import React from "react";
import { motion } from "framer-motion";

// --- ICON IMPORTS ---
import { AiOutlineBarChart } from "react-icons/ai";
import {
  SiPython,
  SiSqlite,
  SiPostgresql,
  SiMongodb,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiTableau,
  SiChartdotjs,
  SiDjango,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiMaterialdesign,
  SiVercel,
} from "react-icons/si";
import { FaDatabase, FaJava, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";
import { FaAws } from "react-icons/fa";
// ------------------------------------

// --- CATEGORY DATA ---
const skillCategories = [
  {
    title: "Programming Languages & Databases",
    skills: [
      { name: "Python", icon: SiPython, color: "text-blue-400" },
      { name: "Java", icon: FaJava, color: "text-orange-500" },
      { name: "JavaScript (ES6+)", icon: TbBrandJavascript, color: "text-yellow-400" },
      { name: "SQL / SQLite", icon: SiSqlite, color: "text-cyan-400" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-sky-500" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
      { name: "HTML5", icon: FaHtml5, color: "text-orange-400" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-blue-400" },
    ],
  },
  {
    title: "Data Science & Machine Learning",
    skills: [
      { name: "Pandas", icon: SiPandas, color: "text-purple-400" },
      { name: "NumPy", icon: SiNumpy, color: "text-blue-500" },
      { name: "Scikit-Learn", icon: SiScikitlearn, color: "text-orange-400" },
      { name: "PySpark", icon: FaDatabase, color: "text-red-400" },
      { name: "Matplotlib", icon: SiChartdotjs, color: "text-green-400" },
    ],
  },
  {
    title: "Data Visualization & Analytics",
    skills: [
      { name: "Power BI", icon: AiOutlineBarChart, color: "text-yellow-400" },
      { name: "Tableau", icon: SiTableau, color: "text-indigo-400" },
      { name: "Advanced MS Excel", icon: FaDatabase, color: "text-lime-400" },
      { name: "EDA / Data Cleaning", icon: SiChartdotjs, color: "text-teal-400" },
    ],
  },
  {
    title: "Backend & Frontend Frameworks",
    skills: [
      { name: "Django / DRF", icon: SiDjango, color: "text-emerald-500" },
      { name: "React.js", icon: SiReact, color: "text-sky-400" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
      { name: "Material-UI (MUI)", icon: SiMaterialdesign, color: "text-pink-400" },
    ],
  },
  {
    title: "Web & Deployment Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "text-red-400" },
      { name: "GitHub", icon: SiGithub, color: "text-gray-300" },
      { name: "Vercel", icon: SiVercel, color: "text-white" },
      { name: "Render", icon: FaAws, color: "text-yellow-500" },
    ],
  },
];
// ------------------------------------

// --- ANIMATIONS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

// --- CARD ---
const SkillCard = ({ name, Icon, color }) => (
  <motion.div
    className="flex flex-col items-center p-6 bg-slate-800/60 backdrop-blur-sm rounded-xl shadow-lg border border-slate-700/50 transition-all duration-300 hover:bg-slate-700/70 hover:scale-[1.02]"
    variants={itemVariants}
    whileHover={{ y: -5, scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <Icon className={`w-12 h-12 mb-3 ${color}`} />
    <h3 className="text-lg font-semibold text-slate-100 text-center">{name}</h3>
  </motion.div>
);

// --- MAIN ---
const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32">
      <h2 className="text-4xl font-bold text-center mb-16 text-cyan-400">
        My Expertise
      </h2>

      <div className="max-w-7xl mx-auto space-y-20">
        {skillCategories.map((category, i) => (
          <motion.div
            key={i}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Category Title */}
            <h3 className="text-2xl font-semibold text-slate-200 mb-8 text-center md:text-left">
              {category.title}
            </h3>

            {/* Skills Grid */}
            <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {category.skills.map((skill, index) => (
                <SkillCard
                  key={index}
                  name={skill.name}
                  Icon={skill.icon}
                  color={skill.color}
                />
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
