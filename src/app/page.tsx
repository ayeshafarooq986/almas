import React from "react";

// Functional component as default export
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center text-center bg-gray-50">
      {/* Image */}
      <img
        src="/img.jpg"
        alt="Home Page"
        width={150}
        height={150}
        className="rounded-full mb-6 shadow-lg ring-4 ring-blue-200"
      />

      {/* Title */}
      <h1 className="text-5xl font-bold text-blue-600">Home Page</h1>

      {/* Paragraph */}
      <p className="mt-4 text-lg text-gray-700 max-w-md">
        Welcome to the homepage of our Next.js project.  
        This simple app is styled with <strong>TailwindCSS</strong>  
        and written in <strong>TypeScript</strong>.
      </p>
    </main>
  );
}
