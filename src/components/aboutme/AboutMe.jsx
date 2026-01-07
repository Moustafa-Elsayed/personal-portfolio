"use client";

import Image from "next/image";
import React, { useState, useTransition } from "react";
import TabButton from "./TabButton";
const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2 dark:text-white text-black">
        <li>JavaScript (ES6+)</li>
        <li>TypeScript</li>
        <li>React.js</li>
        <li>Next.js</li>
        <li>React Native</li>
        <li>Redux / Redux Toolkit</li>
      </ul>
    ),
  },
  {
    title: "Tools",
    id: "tools",
    content: (
      <ul className="list-disc pl-2 dark:text-white text-black">
        <li>Tailwind CSS</li>
        <li>Bootstrap</li>
        <li>Material UI</li>
        <li>Sass</li>
      </ul>
    ),
  },
];
const AboutMe = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };
  return (
    <section
      className="text-black dark:text-white pb-52 pt-7 sm:pt-36"
      id="about"
    >
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4  xl:gap-16 sm:py-16 xl:px-16 ">
        <Image
          src="/images/about-image.png"
          alt="AboutMe"
          width={500}
          height={500}
          className="rounded-md"
        />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-black dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-base lg:text-xl text-black dark:text-[#ADB7BE] ">
            I am a <span className="text-blue-500">Frontend Developer</span> and{" "}
            <span className="text-blue-500">Mobile App Developer</span> with a
            passion for creating interactive, responsive, and user-centric
            applications. With 4+ years of experience, I specialize in building
            modern web applications using{" "}
            <strong>React, Next.js, TypeScript, and React Native</strong>. I
            have successfully delivered multiple e-commerce platforms, admin
            dashboards, and mobile applications. I'm proficient in state
            management (Redux), styling frameworks (Tailwind CSS, Material UI),
            and modern development practices. I'm a quick learner, team player,
            and always eager to tackle new challenges.
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              Skills
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("tools")}
              active={tab === "tools"}
            >
              Tools
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
