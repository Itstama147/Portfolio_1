import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Menu, X, Moon, Sun, Mail, MapPin,
  ChevronRight, Briefcase, GraduationCap,
  Award, FolderOpen, ImageIcon
} from 'lucide-react';

// --- DATA SOURCE ---
const DATA = {
  name: "Dryantama Sucipto", // Digunakan di metadata/footer
  role: "SMAN 28 JAKARTA Student",
  about: "I am a highly driven high school student with a strong passion for innovation, robotics, and research. I thrive at the intersection of technology and real-world problem solving, often transforming complex societal challenges into practical, impactful solutions. With hands-on experience in developing intelligent systems- particularly in Al, IoT, and embedded technologies- enjoy pushing ideas beyond theory into tangible prototypes. I am also actively engaged in academic competitions and research initiatives, continuously seeking opportunities to grow, collaborate, and contribute to a future shaped by technology and purpose.",
  skills: [
    "Project Management", "Teamwork", "Time Management",
    "Multitask", "Critical Thinking", "Problem-solving",
    "Robotics", "AI", "IoT", "Embedded Technologies"
  ],
  education: [
    {
      year: "2024 - Ongoing",
      institution: "SMAN 28 JAKARTA",
      degree: "High School",
      descriptions: [
        "Thriving in a high-performance academic environment, I focus on the intersection of Robotics, IoT, and Applied Sciences. My journey is defined by a commitment to bridging the gap between theoretical knowledge and real-world utility, consistently seeking innovative ways to solve community challenges through technology."
      ],
      bullets: [
        "Developing intelligent system prototypes (IoT & AI) designed to optimize public safety and urban efficiency.",
        "Actively representing my institution in regional research and robotics competitions, fostering a culture of technical innovation.",
        "Maintaining a rigorous standard of excellence with a focus on scientific methodology and disciplined inquiry."
      ]
    },
    {
      year: "2021 - 2024",
      institution: "SMPIT Nurul Fikri",
      degree: "Junior High School",
      descriptions: [
        "A foundational period where I cultivated a deep-seated interest in Scientific Research. During these formative years, I focused on building strong leadership capabilities by steering student organizations toward academic excellence and cross-cultural communication."
      ],
      bullets: [
        "Headed the Science Division of the Youth Scientific Club (KIR), coordinating research initiatives and fostering a peer-to-peer learning environment for young science enthusiasts.",
        "Served as the Head of Academic & Bilingual Affairs for the Student Council (OSIS), where I pioneered programs to enhance student fluency in foreign languages and academic discipline.",
        "Initiated early-stage exploration into research methodology, laying the groundwork for future regional-scale innovations."
      ]
    },
    {
      year: "2015 - 2021",
      institution: "SDIT Pondok Duta",
      degree: "Elementary School",
      descriptions: [
        "A foundational era, where I cultivated the core pillars of my current identity: academic discipline, ethical character, and social responsibility. This period was instrumental in developing a structured approach to learning and a natural curiosity for how the world works."
      ],
      bullets: [
        "Balanced rigorous academic standards with character-driven education, fostering a mindset of integrity and continuous improvement.",
        "Developed an early aptitude for logical reasoning and collaborative problem-solving within a diverse student community.",
        "Actively participated in school-wide social initiatives, building the communication skills and empathy that now drive my leadership roles."
      ]
    }
  ],
  experience: [
    {
      role: "General Mobilization & Environmental Operations Specialist | THALASSIC 2026",
      org: "THALASSIC 2026 Organizing Committee",
      date: "2026 - Ongoing",
      "points": [
        "Strategized and executed comprehensive crowd mobilization plans to ensure a seamless flow of thousands of attendees during high-intensity event sessions.",
        "Directed environmental maintenance operations and waste management systems to uphold high hygiene standards and sustainability goals throughout the venue.",
        "Coordinated with cross-functional teams to manage logistical bottlenecks and ensure rapid response to operational challenges during a large-scale public event.",
        "Monitored and maintained the structural integrity of designated zones, ensuring a safe and organized environment for performers, staff, and visitors.",
      ]
    },
    {
      role: "Technical Lead & Head Instructor | Multifunctional Robotics Workshop",
      org: "ROBOTIK 28",
      date: "2026",
      "points": [
        "Served as the Lead Instructor for the 'Multifunctional Robotics Workshop,' delivering comprehensive technical training on autonomous and remote-controlled robotic systems to high school students.",
        "Spearheaded the technical curriculum and component management for a triple-mode robotic platform, integrating Soccer, Line-Tracer, and Obstacle-Avoidance functionalities into a single hardware architecture.",
        "Engineered a cost-effective procurement strategy for essential hardware components, ensuring accessibility for participants while maintaining high-quality technical standards.",
        "Facilitated deep-dive sessions on sensor integration (Ultrasonic & Infrared) and microcontroller programming, enabling participants to build robots capable of real-time environmental navigation."
      ]
    },
    {
      role: "Deputy Executive Chair of ROBOCAMP 2025 | ROBOCAMP 2025",
      org: "ROBOTIK 28",
      date: "2025 - 2026",
      "points": [
        "Co-led the end-to-end strategic planning and execution of ROBOCAMP 2025, ensuring all program milestones were achieved within the designated timeline and budget.",
        "Directed internal operations and departmental coordination to streamline technical workshops and leadership development activities for over 60 participants.",
        "Supervised the drafting and professional presentation of the project proposal, successfully securing administrative approval and institutional support.",
        "Facilitated cross-functional communication between committees to optimize resource allocation and enhance the overall participant experience."
      ]
    },
    {
      role: "Head of Competitive Robotics Division",
      org: "ROBOTIK 28",
      date: "2025 - Ongoing",
      "points": [
        "Directed the competitive strategy for the robotics club, overseeing the end-to-end preparation of multiple teams for regional, national and international-scale tournaments.",
        "Managed high-pressure competition logistics and technical workflows, ensuring all robotic systems met strict regulatory and performance standards.",
        "Led the selection and mentorship of talent within the organization, fostering a culture of excellence and collaborative innovation in engineering.",
        "Analyzed competition trends and technical requirements to align R&D efforts with winning strategies, resulting in a consistently high competitive standing for the institution."
      ]
    },
    {
      role: "Deputy Head of the Creative Competition Division",
      org: "ASEAN Robotic Day 2025",
      date: "2025",
      "points": [
        "Co-led the strategic design and implementation of creative robotics competitions for a regional-scale event, engaging diverse participants across the ASEAN region.",
        "Architected innovative competition frameworks that integrated cultural themes with advanced technology, aligning with the event’s vision of 'Culture for the Future'.",
        "Managed cross-functional teams to oversee technical logistics, rulebook development, and creative scoring rubrics, ensuring a high-standard and fair competitive environment.",
        "Facilitated international-level coordination to streamline event operations, demonstrating excellence in large-scale project management and technical leadership.",
        "Directly supervised the conceptualization of creative challenges that pushed the boundaries of traditional robotics, fostering innovation and critical thinking among contestants."
      ]
    },
    {
      role: "Research & Robotics Technology Division",
      org: "ROBOTIK 28",
      date: "2024 - 2025",
      "points": [
        "Spearheaded the research and development of autonomous robotic systems, focusing on the implementation of PID control logic and ESP32-based microcontrollers for high-precision tasks.",
        "Engineered innovative technical solutions and prototypes, bridging the gap between theoretical electronic circuitry and functional robotic applications.",
        "Collaborated in a cross-functional technical team to optimize system performance and troubleshoot complex hardware-software integrations during regional-scale robotics competitions.",
        "Conducted systematic R&D on emerging technologies and sensory integration to enhance the efficiency and adaptability of school-wide robotic projects."
      ]
    },
    {
      role: "Event Coordinator for the March 2024 Nufitication Event",
      org: "The Nufitication 2024 Organising Committee",
      date: "2024",
      points: [
        "Executed full-scale oversight of the event from conceptual planning to final evaluation, ensuring all organizational objectives were met with precision.",
        "Engineered real-time solutions for emerging logistical and technical challenges, maintaining seamless event continuity and operational integrity.",
        "Spearheaded the integration of diverse committee functions to deliver a cohesive and high-impact event experience for all stakeholders."
      ]
    },
    {
      role: "Coordinator of the Youth Scientific Research Extracurricular Programme in the Field of Science",
      org: "KIR SMPIT Nurul Fikri",
      date: "2023 - 2024",
      points: [
        "Coordinating and guiding members of the Youth Science Group (KIR) in research projects and scientific activities.",
        "Assisting students in designing, carrying out and presenting research findings, from problem identification through to the final presentation."
      ]
    },
    {
      role: "Head of the Futsal Competition Division",
      org: "The Nufitication 2023 Organising Committee",
      date: "2023",
      "points": [
        "Spearheaded the technical and tactical coordination for a regional-scale sports event, ensuring seamless tournament operations and regulatory compliance.",
        "Managed cross-functional teams to oversee match scheduling, venue logistics, and conflict resolution, resulting in high participant satisfaction and zero operational delays.",
        "Optimized the competition framework to enhance fair play and athlete safety, demonstrating excellence in large-scale event management and leadership."
      ]
    },
    {
      role: "Chief of the Academic and Bilingual Secretariat",
      org: "OSIS SMPIT Nurul Fikri",
      date: "2023 - 2024",
      points: [
        "Leading and managing the secretariat team in supporting the OSIS's academic and bilingual programmes.",
        "Contributing to the development and implementation of projects aimed at improving academic achievement and foreign language skills within the school."
      ]
    }
  ],
  projects: [
    {
      title: "Automatic Basketball Scoring System",
      description: "This project is an Arduino-based arcade basketball system that integrates a P10 LED panel as a visual interface to display a countdown timer and scores in real time via precise screen division. The system works by detecting the ball using an infrared sensor, then processing the input via edge detection logic to ensure accurate scoring, and utilising hardware interrupts to keep the graphics display stable and responsive throughout the game.",
      imagePlaceholder: "/img/Projek/Automatic_Scoring_Basket.jpeg" // Ganti dengan path gambar asli Anda nanti
    },
    {
      title: "SUPERDUPER - Room Booking Website",
      description: "SUPERDUPER is a mobile-based digital room booking system designed to replace manual processes in schools with an efficient, conflict-free solution. The website allows users to monitor room availability in real time and submit bookings without an account, whilst administrators retain full control via a PIN-secured dashboard. With smart features such as double-booking prevention, duplication detection, and alternative slot suggestions, the system optimises school facilities management and ensures more orderly and accurate scheduling.",
      imagePlaceholder: "/img/Projek/SUPERDUPER.png" // Ganti dengan path gambar asli Anda nanti
    },
    {
      title: "Exam Score Prediction System Based on Habits",
      description: "This system is a machine learning-based predictive analytics solution that converts student behaviour patterns, such as study duration and attendance rates, into real-time estimates of academic achievement. Developed through an in-depth feature engineering process and implemented using Streamlit, this application serves as an interactive simulation tool for predicting exam scores and supporting early intervention to improve learning performance.",
      imagePlaceholder: "/img/Projek/Student_Exam_Score_Predictor.png" // Ganti dengan path gambar asli Anda nanti
    },
    {
      title: "SURGE (Smart Urgency Route & Guidance Enhancement): Smart Navigation System Innovation Integrating Artificial Intelligence (AI) and Computer Vision for Ambulance Priority on Public Roads",
      description: "SURGE (Smart Urgency Route & Guidance Enhancement) is an AI-driven emergency traffic management system engineered to drastically reduce ambulance response times in congested urban environments. By synthesizing Computer Vision for real-time traffic density detection with GPS-integrated ESP32 modules and Firebase Realtime Databases, the system creates a seamless coordination link between emergency vehicles and smart traffic signals. Rigorous testing demonstrates that SURGE successfully optimizes emergency transit with a 25.77% increase in efficiency, achieving a 92.5% AI detection accuracy and maintaining near-instantaneous data latency. Ultimately, this innovation serves as a high-reliability technological solution that bridges the gap between advanced automation and life-saving public infrastructure.",
      imagePlaceholder: "/img/Projek/SURGE.png" // Ganti dengan path gambar asli Anda nanti
    }
  ]
};

// --- DATA SOURCE (Hero Hardcoded) ---
const HERO_DATA = {
  date: "22 DESEMBER 2008",
  quote: '“Success is just a series of failed tests that finally passed.”',
  gratitude: "AUTHENTIC",
  status: "POLYMATH.",
  field: "HIGH SCHOOL STUDENTS",
  name: "DRYANTAMA SUCIPTO"
};

// --- ROUTES ---
const ROUTES = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About Me' },
  { path: '/education', name: 'Education' },
  { path: '/experience', name: 'Experience' },
  { path: '/skills', name: 'Skills' },
  { path: '/projects', name: 'Projects' },
  { path: '/contact', name: 'Contact' },
];

// --- COMPONENTS ---

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('[data-cursor-hover="true"]')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:flex items-center justify-center bg-white"
      animate={{
        x: mousePosition.x - 8,
        y: mousePosition.y - 8,
        scale: isHovering ? 3 : 1,
        opacity: isHovering ? 0.8 : 1
      }}
      transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.5 }}
    />
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-16 md:mb-20 flex flex-col items-center text-center">
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-zinc-500 dark:text-zinc-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.h2
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
      className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 dark:text-zinc-50 tracking-tight"
    >
      {children}
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
      className="h-[1px] w-12 bg-zinc-300 dark:bg-zinc-700 mt-8 origin-center"
    />
  </div>
);

const PageWrapper = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
      className={`min-h-screen pt-32 pb-24 max-w-5xl mx-auto px-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- PAGES ---

const HomePage = () => {
  const { scrollY } = useScroll();

  // Efek Parallax
  const yBgText = useTransform(scrollY, [0, 1000], [0, 250]);
  const yImage = useTransform(scrollY, [0, 1000], [0, -80]);

  // Animasi Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1, y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  return (
    <section className="relative w-full h-[100svh] min-h-[700px] flex items-center justify-center overflow-hidden bg-[#fafafa] dark:bg-[#050505]">

      {/* 0. Subtle Grain Overlay */}
      <div
        className="absolute inset-0 z-50 pointer-events-none opacity-[0.03] dark:opacity-[0.05] mix-blend-difference"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* 1. Background Typography */}
      <motion.div
        style={{ y: yBgText }}
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.80 }}
          animate={{ opacity: 1, scale: 0.85 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-[20vw] md:text-[17vw] font-black text-[#B87B51] dark:text-[#9A6038] leading-none tracking-tighter select-none opacity-90 mix-blend-multiply"
        >
          {HERO_DATA.status.replace('.', '')}
          <span className="text-zinc-900 dark:text-white">.</span>
        </motion.h1>
      </motion.div>

      {/* ✅ TAMBAHKAN DI SINI */}
      <p className="absolute top-[35%] right-48 text-sm tracking-[0.4em] font-bold text-[#B87B51] uppercase z-20">
        {HERO_DATA.gratitude}
      </p>

      {/* 2. Character Visual */}
      <motion.div
        style={{ y: yImage }}
        initial={{ opacity: 0, y: 150, filter: "blur(15px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
        className="absolute bottom-0 z-10 w-full h-[75vh] md:h-[85vh] flex justify-center items-end"
      >
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[60vw] md:w-[40vw] h-[40vw] bg-[#B87B51]/10 dark:bg-[#B87B51]/15 blur-[100px] rounded-full z-0 pointer-events-none"></div>

        <img
          src="/img/Homepage/Tes3.png"
          alt="Hero Character"
          data-cursor-hover="true"
          className="relative z-10 top-10 w-auto h-full max-h-[850px] object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.25)] dark:drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] grayscale-[20%] dark:grayscale-[40%] hover:grayscale-0 hover:scale-[1.03] transition-all duration-700 ease-out origin-bottom cursor-none"
        />
      </motion.div>

      {/* 3. Foreground Typography Layout */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="absolute inset-0 z-20 container mx-auto px-6 py-28 md:py-32 flex flex-col justify-between pointer-events-none"
      >
        <div className="flex justify-between items-start w-full mt-4 md:mt-0">
          <motion.div variants={fadeUp} className="max-w-[280px] md:max-w-sm pointer-events-auto flex flex-col gap-4">
            <p className="text-xs md:text-sm tracking-[0.25em] font-bold text-zinc-500 dark:text-zinc-400 uppercase">
              {HERO_DATA.date}
            </p>
            <div className="pl-4 border-l-2 border-[#B87B51] dark:border-[#9A6038]">
              <p className="text-sm md:text-base italic font-serif text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                {HERO_DATA.quote}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-8 mt-auto mb-4 md:mb-0">
          <motion.div variants={fadeUp} className="pointer-events-auto order-2 md:order-1">
            <p className="text-5xl md:text-5xl font-black tracking-[0.2em] uppercase max-w-[220px] md:max-w-none">
              <span className="text-[#B87B51] dark:text-[#9A6038]">{HERO_DATA.field.split(' ').slice(0, -1).join(' ')} </span>
              <br />
              <span className="text-zinc-900 dark:text-white">{HERO_DATA.field.split(' ')[2]}</span>
            </p>
          </motion.div>

          {/* REVISI: Positioning untuk Label & Nama Lengkap */}
          <motion.div variants={fadeUp} className="pointer-events-auto text-left md:text-right order-1 md:order-2 w-full md:w-auto relative md:left-3">
            <h2 className="text-5xl md:text-5xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase leading-[0.85] tracking-tighter">
              {HERO_DATA.name.split(' ')[0]}<br />
              <span className="text-zinc-400 dark:text-zinc-600 font-bold">
                {HERO_DATA.name.split(' ').slice(1).join(' ')}
              </span>
            </h2>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

const AboutPage = () => (
  <PageWrapper>
    <SectionHeading subtitle="#WHOAMI">About Me</SectionHeading>

    <div className="max-w-3xl mx-auto mb-20 text-center">
      <p className="text-lg md:text-2xl leading-relaxed text-zinc-600 dark:text-zinc-300 font-light">
        {DATA.about}
      </p>
    </div>
  </PageWrapper>
);

const EducationPage = () => {
  return (
    <PageWrapper>
      <SectionHeading subtitle="Lifelong Learner">Academic Journey</SectionHeading>

      <div className="relative max-w-5xl mx-auto py-10">

        {/* Garis Penghubung Tengah/Kiri */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-zinc-200 via-zinc-300 to-transparent dark:from-zinc-800 dark:via-zinc-700 transform md:-translate-x-1/2 z-0" />

        {DATA.education.map((edu, index) => {
          // Menentukan posisi di desktop (Kiri atau Kanan secara bergantian)
          const isLeft = index % 2 === 0;

          return (
            <div key={index} className="relative flex flex-col md:flex-row items-center w-full mb-16 md:mb-24 group">

              {/* Indikator Titik Animasi pada Garis */}
              <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#B87B51] dark:border-[#9A6038] bg-[#fafafa] dark:bg-[#050505] z-10 group-hover:scale-150 group-hover:bg-[#B87B51] dark:group-hover:bg-[#9A6038] transition-all duration-500 shadow-md" />

              {/* Wrapper Layout Kiri / Kanan dengan jarak (margin) ke garis tengah */}
              <div className={`flex w-full md:w-1/2 pl-16 md:pl-0 
                ${isLeft ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12 md:ml-auto'}
              `}>

                {/* Box Kartu Pendidikan Utama dengan Animasi Hover */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="w-full relative z-20 bg-white dark:bg-zinc-900/50 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(184,123,81,0.15)] dark:hover:shadow-[0_20px_50px_-15px_rgba(154,96,56,0.15)] hover:border-[#B87B51]/40 dark:hover:border-[#9A6038]/40 transition-all duration-300 cursor-default"
                >

                  {/* Header Kartu */}
                  <div className="mb-6 border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#B87B51] dark:text-[#9A6038] uppercase block mb-3">
                      {edu.year}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight mb-2 group-hover:text-[#B87B51] transition-colors duration-300">
                      {edu.institution}
                    </h3>
                    <div className="flex items-center gap-2">
                      <GraduationCap size={16} className="text-zinc-400" />
                      <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium tracking-wide uppercase">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  {/* Isi Deskripsi (Bisa Paragraf ganda) */}
                  <div className="space-y-4 mb-6">
                    {edu.descriptions.map((desc, idx) => (
                      <p key={idx} className="text-zinc-600 dark:text-zinc-300 leading-relaxed font-light text-sm md:text-base">
                        {desc}
                      </p>
                    ))}
                  </div>

                  {/* Poin-poin Bullets Tambahan (Opsional) */}
                  {edu.bullets && edu.bullets.length > 0 && (
                    <ul className="space-y-3 pt-2">
                      {edu.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-[#B87B51]/80 dark:bg-[#9A6038]/80 rounded-full shrink-0 shadow-sm" />
                          <span className="text-zinc-600 dark:text-zinc-400 font-light text-sm leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                </motion.div>

              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
};

const ExperiencePage = () => (
  <PageWrapper>
    <SectionHeading subtitle="BEYOND THE CLASSROOM">Organizational Journey</SectionHeading>
    <div className="space-y-6 max-w-3xl mx-auto">
      {DATA.experience.map((exp, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
          className="group p-8 md:p-10 bg-transparent rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-all duration-500"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
            <div>
              <p className="text-sm tracking-widest text-zinc-500 dark:text-zinc-400 uppercase mb-3 flex items-center gap-2">
                <Briefcase size={16} /> {exp.org}
              </p>
              <h3 className="text-xl md:text-2xl font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
                {exp.role}
              </h3>
            </div>
            <div className="shrink-0">
              <span className="inline-block px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-full text-xs tracking-widest text-zinc-500 uppercase">
                {exp.date}
              </span>
            </div>
          </div>
          <ul className="space-y-4">
            {exp.points.map((point, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-600 mt-2.5 flex-shrink-0" />
                <span className="text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </PageWrapper>
);

const SkillsPage = () => (
  <PageWrapper>
    <SectionHeading subtitle="MULTIDISCIPLINARY">Technical & Creative Assets</SectionHeading>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
      {DATA.skills.map((skill, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className="p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-center hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors flex flex-col items-center gap-4"
        >
          <Award className="text-zinc-300 dark:text-zinc-700" size={28} />
          <span className="font-medium text-sm text-zinc-800 dark:text-zinc-300 tracking-wide">{skill}</span>
        </motion.div>
      ))}
    </div>
  </PageWrapper>
);

const ProjectsPage = () => {
  const [selectedProject, setSelectedProject] = useState<typeof DATA.projects[number] | null>(null);
  useEffect(() => {
    if (!selectedProject) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedProject]);

  return (
    <PageWrapper>
      <SectionHeading subtitle="INVENTIVE ENDEAVORS">Portfolio of Works</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {DATA.projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group flex flex-col bg-white dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500"
          >
            <div className="relative w-full aspect-[16/10] bg-zinc-100 dark:bg-zinc-800/50 overflow-hidden">
              <img src={project.imagePlaceholder} alt={`${project.title} project preview`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-7 md:p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-medium text-zinc-900 dark:text-zinc-100 mb-4 tracking-tight leading-snug">{project.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed flex-grow">{project.description}</p>
              <button type="button" onClick={() => setSelectedProject(project)} className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between text-left group/detail focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B87B51]">
                <span className="text-xs font-medium tracking-widest text-[#B87B51] dark:text-[#9A6038] uppercase flex items-center gap-2"><FolderOpen size={14} /> View details</span>
                <span className="w-8 h-8 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-400 group-hover/detail:bg-zinc-900 group-hover/detail:text-white dark:group-hover/detail:bg-white dark:group-hover/detail:text-zinc-900 transition-colors"><ChevronRight size={14} /></span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>
      <AnimatePresence>
        {selectedProject && (
          <motion.div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
            <motion.section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#fafafa] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl" initial={{ y: 24, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 16, scale: 0.98 }}>
              <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details" className="absolute right-4 top-4 z-10 rounded-full p-2 bg-black/60 text-white hover:bg-black"><X size={20} /></button>
              <img src={selectedProject.imagePlaceholder} alt={`${selectedProject.title} preview`} className="w-full max-h-[360px] object-cover" />
              <div className="p-7 md:p-10"><p className="text-xs tracking-[0.25em] uppercase text-[#B87B51] mb-3">Project overview</p><h3 id="project-dialog-title" className="text-2xl md:text-3xl font-semibold text-zinc-900 dark:text-white mb-5">{selectedProject.title}</h3><p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{selectedProject.description}</p></div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

const ContactPage = () => (
  <PageWrapper>
    <SectionHeading subtitle="OPEN FOR COLLABORATION">Connect & Co-create</SectionHeading>
    <div className="grid md:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
      <div className="md:col-span-5 space-y-10">
        <p className="text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
          Driven by a passion for robotics, scientific research, and creative synthesis, I am always looking for opportunities to solve complex problems and build impactful solutions. Whether it's a technical challenge or a creative venture, let's start a conversation
        </p>

        <div className="space-y-8">
          <div className="flex items-start gap-6 group">
            <div className="w-12 h-12 border border-zinc-200 dark:border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors shrink-0">
              <MapPin size={20} strokeWidth={1.5} />
            </div>
            <div className="pt-1">
              <h4 className="text-xs tracking-widest uppercase text-zinc-500 mb-2">Location</h4>
              <p className="text-zinc-900 dark:text-zinc-200 font-medium">SMAN 28 JAKARTA<br /><span className="text-zinc-500 dark:text-zinc-400 font-light">DKI Jakarta</span></p>
            </div>
          </div>

          <div className="flex items-start gap-6 group">
            <div className="w-12 h-12 border border-zinc-200 dark:border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors shrink-0">
              <Mail size={20} strokeWidth={1.5} />
            </div>
            <div className="pt-1">
              <h4 className="text-xs tracking-widest uppercase text-zinc-500 mb-2">Email</h4>
              <p className="text-zinc-900 dark:text-zinc-200 font-medium">Opens your email app</p>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="md:col-span-7"
      >
        <form onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; const values = new FormData(form); const subject = encodeURIComponent(String(values.get('subject') || 'Portfolio inquiry')); const body = encodeURIComponent(`From: ${values.get('name')}\nEmail: ${values.get('email')}\n\n${values.get('message')}`); window.location.href = `mailto:?subject=${subject}&body=${body}`; }} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs tracking-widest uppercase text-zinc-500">Full Name</label>
              <input name="name" type="text" autoComplete="name" required className="w-full px-0 py-3 bg-transparent border-b border-zinc-300 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100 outline-none text-zinc-900 dark:text-white transition-colors placeholder:text-zinc-300 dark:placeholder:text-zinc-700" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-xs tracking-widest uppercase text-zinc-500">Email</label>
              <input name="email" type="email" autoComplete="email" required className="w-full px-0 py-3 bg-transparent border-b border-zinc-300 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100 outline-none text-zinc-900 dark:text-white transition-colors placeholder:text-zinc-300 dark:placeholder:text-zinc-700" placeholder="john@example.com" />
            </div>
          </div>
          <div className="space-y-2 pt-4">
            <label className="text-xs tracking-widest uppercase text-zinc-500">Subject</label>
            <input name="subject" type="text" required className="w-full px-0 py-3 bg-transparent border-b border-zinc-300 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100 outline-none text-zinc-900 dark:text-white transition-colors placeholder:text-zinc-300 dark:placeholder:text-zinc-700" placeholder="Research Collaboration, Robotics Inquiry, Creative Project, or Academic Discussion" />
          </div>
          <div className="space-y-2 pt-4">
            <label className="text-xs tracking-widest uppercase text-zinc-500">Message</label>
            <textarea name="message" required rows={4} className="w-full px-0 py-3 bg-transparent border-b border-zinc-300 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100 outline-none resize-none text-zinc-900 dark:text-white transition-colors placeholder:text-zinc-300 dark:placeholder:text-zinc-700" placeholder="Write your message here..."></textarea>
          </div>
          <div className="pt-6">
            <button type="submit" className="px-8 py-4 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-white transition-colors flex items-center gap-3">
              Continue with Email <ChevronRight size={16} />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  </PageWrapper>
);

// --- MAIN LAYOUT & ROUTER ---

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname in Object.fromEntries(ROUTES.map(route => [route.path, true])) ? window.location.pathname : '/');

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(ROUTES.some(route => route.path === path) ? path : '/');
      setIsMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== window.location.pathname) window.history.pushState({}, '', path);
    setCurrentPath(path);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/': return <HomePage />;
      case '/about': return <AboutPage />;
      case '/education': return <EducationPage />;
      case '/experience': return <ExperiencePage />;
      case '/skills': return <SkillsPage />;
      case '/projects': return <ProjectsPage />;
      case '/contact': return <ContactPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className={`min-h-screen bg-[#fafafa] dark:bg-[#050505] text-zinc-600 dark:text-zinc-400 font-sans selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-900 transition-colors duration-700 flex flex-col`}>
      <style dangerouslySetInnerHTML={{
        __html: `
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e4e4e7; }
        .dark ::-webkit-scrollbar-thumb { background: #27272a; }
        ::-webkit-scrollbar-thumb:hover { background: #d4d4d8; }
        .dark ::-webkit-scrollbar-thumb:hover { background: #3f3f46; }
        
        .marquee-content {
          display: flex;
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />

      <CustomCursor />

      {/* --- NAVBAR --- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#fafafa]/80 dark:bg-[#050505]/80 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-900/50 transition-colors duration-700">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="text-lg font-black tracking-[0.2em] text-zinc-900 dark:text-white uppercase z-50">
            {HERO_DATA.name.split(' ')[0]}.
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {ROUTES.filter(r => r.path !== '/').map((route) => {
              const isActive = currentPath === route.path;
              return (
                <button
                  key={route.path}
                  onClick={() => navigate(route.path)}
                  className={`relative text-xs font-medium tracking-widest uppercase transition-colors duration-300 py-2 ${isActive ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                >
                  {route.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 bottom-0 h-px bg-zinc-900 dark:bg-white"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={toggleTheme}
              className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="px-6 py-2.5 border border-zinc-200 dark:border-zinc-800 text-xs font-medium tracking-widest uppercase text-zinc-900 dark:text-white hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-zinc-900 transition-all duration-300 whitespace-nowrap"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="flex md:hidden items-center gap-6 z-50">
            <button onClick={toggleTheme} className="text-zinc-500 dark:text-zinc-400">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMenuOpen} className="text-zinc-900 dark:text-white">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              id="mobile-navigation" className="absolute top-24 left-0 right-0 bg-[#fafafa] dark:bg-[#050505] border-b border-zinc-200 dark:border-zinc-900 md:hidden shadow-2xl"
            >
              <div className="p-6 flex flex-col gap-4">
                {ROUTES.map((route) => (
                  <button
                    key={route.path}
                    onClick={() => navigate(route.path)}
                    className={`text-left text-sm tracking-widest uppercase font-medium py-3 border-b border-zinc-100 dark:border-zinc-900/50 transition-colors ${currentPath === route.path
                      ? 'text-zinc-900 dark:text-white'
                      : 'text-zinc-400'
                      }`}
                  >
                    {route.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* --- PAGE CONTENT WITH TRANSITIONS --- */}
      <main className="flex-grow flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          <motion.div key={currentPath} className="flex-grow flex flex-col w-full">
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* --- FOOTER & SUBTLE MARQUEE --- */}
      <footer className="border-t border-zinc-200 dark:border-zinc-900 relative z-10 overflow-hidden bg-[#fafafa] dark:bg-[#050505]">
        <div className="py-4 border-b border-zinc-200/50 dark:border-zinc-900/50 overflow-hidden flex whitespace-nowrap opacity-40">
          <div className="marquee-content flex gap-12 items-center text-xs tracking-[0.3em] font-light text-zinc-500 uppercase">
            {[...Array(4)].map((_, i) => (
              <React.Fragment key={i}>
                <span>INNOVATION</span> <span>•</span>
                <span>ROBOTICS</span> <span>•</span>
                <span>RESEARCH</span> <span>•</span>
                <span>ARTIFICIAL INTELLIGENCE</span> <span>•</span>
                <span>INTERNET OF THINGS</span> <span>•</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs tracking-widest uppercase font-medium text-zinc-500">
            © {new Date().getFullYear()} {DATA.name}.
          </p>
          <div className="flex items-center gap-8 text-xs tracking-widest uppercase font-medium text-zinc-500">
            <button onClick={() => navigate('/')} className="hover:text-zinc-900 dark:hover:text-white transition-colors">Home</button>
            <button onClick={() => navigate('/contact')} className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}