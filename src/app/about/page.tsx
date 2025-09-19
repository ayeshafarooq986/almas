import React, { FC } from "react";

// FC type with arrow function
const About: FC = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center bg-white">
      {/* Image */}
      <div className="mb-6">
        <img
          src="/img.jpg"
          alt="About Page"
          width={150}
          height={150}
          className="rounded-full shadow-xl border-2 border-green-400"
        />
      </div>

      {/* Title */}
      <h2 className="text-4xl font-extrabold text-green-600">About Us</h2>

      {/* Paragraph */}
      <p className="mt-3 text-gray-600 text-lg leading-relaxed max-w-lg">
        This page gives you more information about our work and goals.  
        We love building clean, modern, and responsive web applications  
        using Next.js and TailwindCSS.
      </p>
    </section>
  );
};

export default About;
