import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SKILLS = [
  {
    name: "HTML5",
    color: "#E44D26",
    desc: "Semantic, accessible markup",
    icon: "https://cdn.simpleicons.org/html5/E44D26",
  },
  {
    name: "CSS3",
    color: "#264DE4",
    desc: "Layouts, Flexbox & animations",
    icon: "https://img.icons8.com/color/css3.png",
  },
  {
    name: "JavaScript",
    color: "#F0DB4F",
    desc: "ES6+, DOM, async/await",
    icon: "https://cdn.simpleicons.org/javascript/F0DB4F",
  },
  {
    name: "Tailwind CSS",
    color: "#38BDF8",
    desc: "Utility-first design system",
    icon: "https://cdn.simpleicons.org/tailwindcss/38BDF8",
  },
  {
    name: "React",
    color: "#61DAFB",
    desc: "Components, hooks, state",
    icon: "https://cdn.simpleicons.org/react",
  },
];

const TOOLS = [
  {
    name: "Git",
    color: "#F05032",
    icon: "https://cdn.simpleicons.org/git/F05032",
  },
  {
    name: "GitHub",
    color: "#e6e6e6",
    icon: "https://cdn.simpleicons.org/github/e6e6e6",
  },
  {
    name: "VS Code",
    color: "#007ACC",
    icon: "https://img.icons8.com/color/144/visual-studio-code-2019.png",
  },
];

const MARQUEE_ITEMS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Tailwind CSS",
  "React",
  "Vite",
  "Git",
  "GitHub",
  "VS Code",
  "Responsive Design",
];

export default function Skills() {
  const headingRef = useRef(null);
  const isHeadingVisible = useInView(headingRef, {
    once: true,
    margin: "-80px",
  });

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeadingVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-sm font-mono uppercase tracking-[0.25em] text-zinc-500">
            My Arsenal
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Skills & <span className="text-blue-400">Tools</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-zinc-400">
            Technologies I use to craft modern, responsive, and accessible web
            experiences.
          </p>
        </motion.div>
      </div>

      <div className="mt-10 overflow-hidden border-y border-white/10 bg-white/5 py-4">
        <div className="flex w-max animate-[marquee_20s_linear_infinite] gap-6 whitespace-nowrap text-sm text-zinc-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SKILLS.map((skill, index) => (
            <motion.article
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
              className="rounded-2xl border border-white/10 bg-zinc-950/70 p-5 shadow-lg shadow-black/20"
            >
              <div className="flex items-start gap-4">
                <div
                  className="rounded-xl border border-white/10 bg-white/5 p-3"
                  style={{ backgroundColor: `${skill.color}15` }}
                >
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {skill.desc}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
          <p className="text-sm font-mono uppercase tracking-[0.25em] text-zinc-500">
            Dev Tools
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {TOOLS.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300"
              >
                <span className="h-4 w-4">
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    className="h-4 w-4 object-contain"
                  />
                </span>
                {tool.name}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
