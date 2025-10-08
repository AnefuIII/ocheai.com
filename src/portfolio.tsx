import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  GraduationCap,
  BookOpen,
  Code2,
  Brain,
  Boxes,
  Award,
  Rocket,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";

const container = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Section = ({
  id,
  title,
  icon,
  children,
}: {
  id: string;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section id={id} className="scroll-mt-24 py-16 md:py-24">
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-6xl px-4"
    >
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl p-2 shadow-sm ring-1 ring-black/5">
          {icon}
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </motion.div>
  </section>
);

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm leading-5 shadow-sm">
    {children}
  </span>
);

export default function Portfolio() {
  const name = "Anefu Peter Oche";
  const tagline = "AI & Data Science Professional";
  const summary = (
    <>
      An <strong>AI & Data Science Professional</strong> with a strong
      foundation in <strong>machine learning</strong>,{" "}
      <strong>deep learning</strong>, and applied AI research. I hold an MSc in
      Computer Science (CGPA 3.95/5.0) with projects addressing racial bias in
      facial recognition, MLOps, and image classification. I am an experienced
      instructor and researcher with a proven record of training students,
      mentoring professionals, and leading AI projects. I am adept at applying
      technology to solve real-world challenges, with expertise in Python, Data
      Science, and Artificial Intelligence.
    </>
  );

  const contacts = {
    email: "anefuoche@gmail.com",
    phone1: "+2348112867349",
    address: "Abuja, Nigeria",
    portfolio: "https://anefuiii.github.io",
    linkedin: "https://www.linkedin.com/in/ocheai/",
    githubSpine: "https://github.com/AnefuIII/MLOps_spine_disease",
    githubRealFake:
      "https://github.com/AnefuIII/MLZoomCamp/tree/main/capstone1",
  };

  const skills = {
    programming: ["Python", "SQL", "Tableau", "Docker", "Git"],
    ai: [
      "Machine Learning",
      "Deep Learning",
      "Neural Networks",
      "MLOps",
      "RAG Systems",
      "Vector Databases",
      "Prompt Engineering",
      "LLM Integration",
    ],
    data: ["Data Science", "Data Analysis", "Research", "Statistics"],
    other: ["Teaching", "Curriculum Development", "Effective Communication"],
  };

  const education = [
    {
      degree: "M.Sc. Computer Science",
      school: "Nile University of Nigeria, Abuja",
      period: "2021 – 2023",
      note: "Thesis: Addressing racial bias in face recognition using contour-based methods (Python implementation).",
    },
    {
      degree: "B.Tech. Information & Media Technology",
      school: "Federal University of Technology, Minna",
      period: "2012 – 2017",
      note: "Final Project: Student Attendance Management System using face recognition (Java).",
    },
  ];

  const experience = [
    {
      role: "Instructor, Machine Learning & Data Science",
      org: "Espirogen Networks, Abuja",
      period: "Sept 2023 – Sept 2024",
      bullets: [
        "Designed and delivered hands-on training programs on Python, Machine Learning, and Data Science for students and early-career professionals.",
        "Guided participants in applying ML concepts to real-world problems, including building predictive models and analyzing large datasets.",
        "Mentored students on capstone projects, helping them transition from classroom concepts to deployable solutions.",
        "Served as AI Project Lead, coordinating research and development projects while fostering a collaborative learning environment.",
        "Recognized for making complex concepts simple and relatable, enabling learners from non-technical backgrounds to thrive.",
      ],
    },
    {
      role: "Instructor, 3D Character Animation",
      org: "Black House Animation Studio – Cybertech Summer Holiday Camp",
      period: "2019 - 2022",
      bullets: [
        "Designed and delivered an interactive curriculum introducing children to 3D animation tools and concepts.",
        "Guided 30+ participants through hands-on projects, helping them animate characters and develop short storylines.",
        "Encouraged creativity, teamwork, and presentation skills by having participants showcase their projects at the camp’s closing event.",
        "Praised by parents and organizers for making complex animation tools engaging and accessible to young learners.",
      ],
    },
    {
      role: "Instructor, AI6 Cohort",
      org: "Beehive Concepts, Abuja",
      period: "August 2021",
      bullets: [
        "Facilitated workshops on Python, Data Science, and Machine Learning, helping 40+ learners gain practical technical skills.",
        "Supervised group projects where participants built basic ML models for real-world use cases such as sales prediction and text classification.",
        "Fostered a supportive learning community by encouraging peer-to-peer mentoring and collaboration.",
        "Received positive feedback from participants for being approachable and simplifying challenging concepts.",
      ],
    },
    {
      role: "Computer Science Teacher (NYSC)",
      org: "Ona-ara LGA, Ibadan",
      period: "Jan 2019 – Dec 2019",
      bullets: [
        "Delivered computer science curriculum, enabling students to achieve learning goals.",
        "Partnered with Google Africa Code Week to maximize student engagement in computing.",
        "Organized extracurricular activities, including educational field trips.",
        "Secured funding and procured 2 desktop computers for the school library.",
        "Served as Corp Liaison Officer, overseeing 150+ corps members in Ona-ara LGA.",
      ],
    },
  ];

  const projects = [
    {
      title: "AutoGen Documentation AI Assistant (RAG)",
      description:
        "A Retrieval-Augmented Generation (RAG) agent that uses Hybrid Search to answer technical questions based on the official Microsoft AutoGen documentation. Built with Streamlit and OpenAI API.",
      tags: ["RAG", "LLM", "Hybrid Search", "Streamlit", "Python"],
      link: "https://github.com/AnefuIII/aihero",
    },
    {
      title: "Bias Reduction in Face Recognition (M.Sc. Thesis)",
      description:
        "Python-based solution using contour methods to address racial bias.",
      tags: ["Research", "Responsible AI", "Python"],
      link: contacts.portfolio,
    },
    {
      title: "Spine Disease Prediction (MLOps)",
      description:
        "End-to-end ML project with MLOps practices for spine disease prediction.",
      tags: ["Python", "ML", "MLOps", "XGBoost"],
      link: contacts.githubSpine,
    },
    {
      title: "Real vs Fake Image Classification",
      description:
        "Computer vision project distinguishing real images from deepfakes.",
      tags: ["Python", "CV", "ML"],
      link: contacts.githubRealFake,
    },
    {
      title: "Student Attendance System using Face Recognition",
      description:
        "Undergraduate project using Java-based face recognition for attendance.",
      tags: ["Java", "CV"],
      link: contacts.portfolio,
    },
  ];

  const certs = [
    "Machine Learning — Stanford Online (Coursera)",
    "Neural Networks & Deep Learning — DeepLearning.AI (Coursera)",
    "MLOps Zoomcamp — DataTalks",
    "Machine Learning Zoomcamp — DataTalks",
    "Data Science with Python — IBM CognitiveClass",
    "Introduction to Python — Microsoft EdX",
    "Statistical Thinking with Python — Datacamp",
  ];

  const professionalMembership = "Member, Data Science Nigeria (DSN)";
  const extracurricular = ["Reading", "Martial Arts"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="hover:opacity-80">
            <img
              src="/images/logo-no-bg.png"
              alt="OcheAI Logo"
              className="h-[70px] w-[70px]"
            />
          </a>
          <nav className="hidden gap-6 md:flex">
            {[
              ["About", "about"],
              ["Skills", "skills"],
              ["Experience", "experience"],
              ["Projects", "projects"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm hover:opacity-80"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a
                href={contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.12),transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs md:text-sm shadow-sm">
              <Rocket className="h-4 w-4" /> Available for AI/ML roles &
              teaching engagements
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              {name}
            </h1>
            <p className="mt-2 text-lg md:text-xl text-slate-600">{tagline}</p>
            <p className="mt-4 max-w-2xl text-slate-600">{summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild variant="default" className="rounded-2xl">
                <a href="#projects" className="inline-flex items-center gap-2">
                  <Code2 className="h-4 w-4" /> View Projects
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-2xl">
                <a href="#contact" className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" /> Contact Me
                </a>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {contacts.address}
              </span>
              <a
                href={contacts.portfolio}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <ExternalLink className="h-4 w-4" />
                anefuiii.github.io
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square w-full rounded-3xl border bg-white shadow-xl ring-1 ring-black/5 p-6">
              <div className="grid h-full place-items-center rounded-2xl bg-gradient-to-br from-slate-100 to-white">
                <img
                  src="/images/Pokecut_1756261539406.png"
                  alt="Anefu Peter Oche"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <Section id="about" title="About Me" icon={<BookOpen className="h-5 w-5" />}>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardContent className="p-6 text-slate-700 leading-relaxed">
              <p>
                As an AI & Data Science professional, I am passionate about applying technology to solve real-world challenges. My academic journey, including a master's thesis on mitigating racial bias in facial recognition, has given me a strong foundation in both research and practical application.
              </p>
              <p className="mt-4">
                I thrive in roles that combine technical development with teaching and mentorship. My experience ranges from training early-career professionals in Python and machine learning to guiding children through their first 3D animation projects. My goal is to create impactful solutions and foster engaging learning environments.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Facts</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <Tag>MSc CGPA: 3.95/5.0</Tag>
              <Tag>B.Tech CGPA: 3.74/5.0</Tag>
              <Tag>{professionalMembership}</Tag>
              <Tag>Corp Liaison Officer (150+ corps)</Tag>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills" icon={<Boxes className="h-5 w-5" />}>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Programming & Tools</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.programming.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">AI/ML Expertise</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.ai.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Data & Analytics</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.data.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Other Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.other.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience" icon={<Award className="h-5 w-5" />}>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-200 md:left-1/2" />
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className={`relative md:grid md:grid-cols-2 md:gap-8`}>
                <div className={`md:text-right md:pr-10 ${i % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
                  <h3 className="font-semibold">{exp.role}</h3>
                  <p className="text-sm text-slate-600">{exp.org}</p>
                </div>
                <div className={`md:pl-10 ${i % 2 === 0 ? "md:order-2" : "md:order-1"}`}>
                  <div className="text-sm text-slate-600">{exp.period}</div>
                  <ul className="mt-2 list-disc pl-5 text-slate-700">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-slate-400 md:left-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" icon={<Code2 className="h-5 w-5" />}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4 }}
              className="group block rounded-2xl border bg-white p-5 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold group-hover:underline">{p.title}</h3>
                <Github className="h-5 w-5 opacity-60" />
              </div>
              <p className="mt-2 text-sm text-slate-600">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Badge key={t} className="rounded-full">{t}</Badge>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" title="Education" icon={<GraduationCap className="h-5 w-5" />}>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-base">{e.degree}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                <div>{e.school}</div>
                <div className="mt-1">{e.period}</div>
                {e.note && <div className="mt-2 text-slate-700">{e.note}</div>}
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certifications" title="Certifications" icon={<Award className="h-5 w-5" />}>
        <div className="grid gap-3 md:grid-cols-2">
          {certs.map((c) => (
            <div key={c} className="rounded-2xl border bg-white p-3 text-sm shadow-sm">{c}</div>
          ))}
        </div>
      </Section>

      {/* Interests and Membership */}
      <Section id="other" title="Professional Membership & Interests" icon={<Brain className="h-5 w-5" />}>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Professional Membership</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="text-sm">{professionalMembership}</Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Extracurricular Interests</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {extracurricular.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </CardContent>
          </Card>
        </div>
      </Section>


      {/* Contact */}
      <Section id="contact" title="Contact" icon={<Mail className="h-5 w-5" />}>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardContent className="p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <a href={`mailto:${contacts.email}`} className="flex items-center gap-3 rounded-2xl border p-3 hover:bg-slate-50">
                  <Mail className="h-5 w-5" /> {contacts.email}
                </a>
                <a href={`tel:${contacts.phone1}`} className="flex items-center gap-3 rounded-2xl border p-3 hover:bg-slate-50">
                  <Phone className="h-5 w-5" /> {contacts.phone1}
                </a>
                <a href={contacts.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border p-3 hover:bg-slate-50">
                  <Linkedin className="h-5 w-5" /> LinkedIn Profile
                </a>
              </div>
              <p className="mt-4 flex items-start gap-3 text-sm text-slate-600"><MapPin className="mt-0.5 h-5 w-5" /> {contacts.address}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Let’s Work Together</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600">
              I am open to roles in <strong>AI/ML engineering</strong>, <strong>data science</strong>, and <strong>technical training</strong>. If you’re building responsible AI or ML education programs, I’d love to help.
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} {name}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href={contacts.portfolio} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1"><ExternalLink className="h-4 w-4" /> Portfolio</a>
            <a href={contacts.linkedin} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            <a href={contacts.githubSpine} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1"><Github className="h-4 w-4" /> GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}