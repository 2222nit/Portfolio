import React from "react";
import profile from "../Images/profile.png";

export default function About() {
  return (
    <div
      id="about"
      className="bg-black text-white py-16 px-5 sm:px-8 md:px-16 flex flex-col md:flex-row items-center gap-10 md:gap-0 min-h-screen"
    >
      {/* Text Section */}
      <div className="md:w-1/2 flex flex-col gap-6 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl font-bold underline">
          ABOUT
        </h2>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          I am a passionate and dedicated aspiring web developer with a strong
          interest in building modern, responsive, and user-friendly websites. I
          enjoy turning ideas into real-world digital experiences through clean
          and efficient code.
        </p>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          I have a solid foundation in front-end technologies like HTML, CSS,
          JavaScript, and React, and I am continuously learning new tools and
          frameworks to improve my skills. I focus on creating visually
          appealing interfaces while ensuring performance and accessibility.
        </p>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          As a fresher, I am eager to gain real-world experience, collaborate
          with professionals, and contribute to meaningful projects. I am
          committed to growing as a developer and building impactful digital
          solutions.
        </p>
      </div>

      {/* Image Section */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={profile}
          alt="profile"
          className="w-52 sm:w-64 md:w-80 lg:w-96 rounded-lg object-cover"
        />
      </div>
    </div>
  );
}