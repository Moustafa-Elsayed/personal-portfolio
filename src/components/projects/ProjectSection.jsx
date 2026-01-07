"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 4,
    title: "Amazon Clone",
    description:
      "Full-featured e-commerce platform built with Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Stripe payment integration, and Redux Persist for state management.",
    image: "/images/amazon.png" || "",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/amazon-clone",
    previewUrl:
      "https://amazon-clone-b43kipbyl-moustafa-elsayeds-projects.vercel.app/",
  },
  {
    id: 8,
    title: "Admin Dashboard",
    description:
      "Comprehensive admin dashboard built with React, Material UI, and React Router DOM featuring data visualization and management tools.",
    image: "/images/6.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/AdminDashboard",
    previewUrl: "https://admin-dashboard-eight-indol.vercel.app/",
  },
  {
    id: 6,
    title: "Online Course Platform",
    description:
      "Full-stack MERN application built with Next.js, Redux Toolkit, Material UI, Express.js, and MongoDB for online learning management.",
    image: "/images/image8.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/onlinecourse",
    previewUrl: "https://onlinecourse-ho3r.vercel.app/",
  },
  {
    id: 9,
    title: "Movies Streaming App",
    description:
      "Mobile streaming application built with React Native CLI and TMDB API, featuring movie browsing, search, and detailed information.",
    image: "/images/moviestime.png" || "",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/Moustafa-Elsayed/MoviesTime",
    previewUrl: "https://github.com/Moustafa-Elsayed/MoviesTime",
  },
  {
    id: 1,
    title: "Onix Website",
    description:
      "Modern responsive website built with React, Material UI, React Router DOM, Framer Motion animations, and Formik/Yup form validation.",
    image: "/images/1.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/onix",
    previewUrl: "https://onix-alpha.vercel.app/",
  },
  {
    id: 2,
    title: "Kasper E-commerce",
    description:
      "Multi-language e-commerce platform with Material UI, React Router DOM, Framer Motion, Redux state management, and i18n internationalization.",
    image: "/images/2.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/kasper",
    previewUrl: "https://kasper-one.vercel.app/",
  },
  {
    id: 3,
    title: "NFT Marketplace App",
    description:
      "Mobile NFT marketplace application built with React Native Expo, featuring NFT browsing, filtering, and detailed views.",
    image: "/images/nft.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/Moustafa-Elsayed/NFT-marketPlace",
    previewUrl: "https://github.com/Moustafa-Elsayed/NFT-marketPlace",
  },
  {
    id: 5,
    title: "MarketEase E-commerce",
    description:
      "E-commerce platform built with React, Redux Toolkit, Material UI, RTK Query, Framer Motion, and AOS animations for smooth user experience.",
    image: "" || "/images/no.jpg",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/MarketEase",
    previewUrl: "/",
  },
  {
    id: 10,
    title: "Weather App",
    description:
      "Mobile weather application built with React Native CLI and Weather API, providing real-time weather data and forecasts.",
    image: "/images/weather.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/Moustafa-Elsayed/Weather",
    previewUrl: "/",
  },
  {
    id: 7,
    title: "Eflyer E-commerce",
    description:
      "E-commerce shopping platform built with React, Redux Toolkit, Material UI, and React Router DOM for seamless shopping experience.",
    image: "/images/eflyer.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Moustafa-Elsayed/eflyer",
    previewUrl: "https://eflyer-mocha.vercel.app/",
  },
  {
    id: 11,
    title: "Facebook Clone App",
    description:
      "Social media application built with React Native CLI, featuring vector icons, Stripe integration, and React Navigation for smooth user flows.",
    image: "/images/fc.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/Moustafa-Elsayed/FaceBookClone",
    previewUrl: "https://github.com/Moustafa-Elsayed/FaceBookClone",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => setTag(newTag);

  const uniqueProjectsData = projectsData.filter(
    (project, index, self) =>
      index === self.findIndex((p) => p.id === project.id)
  );

  const filteredProjects = uniqueProjectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="sm:pt-28 pt-24">
      <h2 className="text-center text-4xl font-bold text-black dark:text-white mt-4 mb-8 md:mb-12">
        Projects
      </h2>
      <div className="flex justify-center items-center gap-3 mb-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
      </div>
      <ul
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredProjects.map((project, index) => (
          <motion.li
            key={project.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.2 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
