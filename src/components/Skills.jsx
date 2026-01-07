import React from "react";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import ManageHistoryIcon from "@mui/icons-material/ManageHistory";
import DeveloperBoardIcon from "@mui/icons-material/DeveloperBoard";
import DevicesIcon from "@mui/icons-material/Devices";
const data = [
  {
    icon: (
      <DevicesIcon
        sx={{
          fontSize: "30px",
        }}
      />
    ),
    title: "Frontend Development",
    desc: "Building modern, responsive web applications using the latest features of React, Next.js, and TypeScript with best practices.",
  },
  {
    icon: (
      <PhoneAndroidIcon
        sx={{
          fontSize: "30px",
        }}
      />
    ),
    title: "Mobile App Development",
    desc: "Developing cross-platform mobile applications with React Native for both Android and iOS platforms.",
  },
  {
    icon: (
      <DesignServicesIcon
        sx={{
          fontSize: "30px",
        }}
      />
    ),
    title: "UX/UI Design",
    desc: "Creating intuitive user interfaces with modern design principles using Figma and Adobe XD, focusing on user experience.",
  },
  {
    icon: (
      <ManageHistoryIcon
        sx={{
          fontSize: "30px",
        }}
      />
    ),
    title: "Performance & SEO",
    desc: "Optimizing applications for speed, performance, and search engine visibility with modern tools and techniques.",
  },
  {
    icon: (
      <DeveloperBoardIcon
        sx={{
          fontSize: "30px",
        }}
      />
    ),
    title: "Continuous Learning",
    desc: "Staying current with the latest frontend technologies, frameworks, and industry best practices through continuous learning.",
  },
];
const Skills = () => {
  return (
    <section className="text-black" id="about">
      <div className="text-center pb-6 ">
        <span className=" text-black dark:text-white p-3 rounded-lg border border-gray-500 font-bold pb-2">
          What I Can Offer
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        {data.map((item) => {
          return (
            <div
              key={item.id}
              className="bg-[#dedede] dark:bg-white p-8 w-full h-full rounded-lg"
            >
              <div className="bg-white dark:bg-[#dedede] rounded-md w-fit p-2">
                {item.icon}
              </div>
              <div className="text-black font-bold pt-3 pb-3 text-base md:text-xl">
                {item.title}
              </div>
              <div className="text-black ">{item.desc}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
