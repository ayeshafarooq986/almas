import React from "react";

// Contact Page written as a named function
function Contact() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-center">
      {/* Image */}
      <figure className="mb-6">
        <img
          src="/img.jpg"
          alt="Contact Page"
          width={150}
          height={150}
          className="rounded-full shadow-md border-4 border-red-300"
        />
        <figcaption className="text-sm text-gray-500 mt-1">Get in touch</figcaption>
      </figure>

      {/* Title */}
      <h1 className="text-4xl font-semibold text-red-600">Contact Us</h1>

      {/* Paragraph */}
      <p className="mt-4 text-md text-gray-700 max-w-md">
        Have questions or suggestions?  
        Feel free to reach out to us anytime.  
        We are always open to feedback and collaboration.
      </p>
    </div>
  );
}

export default Contact;
