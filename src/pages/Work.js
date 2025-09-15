import React from "react";

const works = [
  {
    imgSrc: "/images/project-1.jpg",
    title: "Mietwagen-Tool",
    tags: ["API", "MVC", "Development"],
    projectLink: "#",
  },
  {
    imgSrc: "/images/project-2.jpg",
    title: "Netflix-Klon",
    tags: ["API", "SPA"],
    projectLink: "#",
  },
  {
    imgSrc: "/images/project-3.jpg",
    title: "Ecommerce Shop",
    tags: ["eCommerce","Development", "API"],
    projectLink: "#",
  },
  {
    imgSrc: "/images/project-4.jpg",
    title: "Event Homepage",
    tags: ["Web-design", "Development"],
    projectLink: "#",
  },
  {
    imgSrc: "/images/project-5.jpg",
    title: "Tic Tac Toe",
    tags: ["eCommerce", "Development"],
    projectLink: "#",
  },
  {
    imgSrc: "/images/project-6.jpg",
    title: "usLuzern Shop",
    tags: ["eCommerce","Web-design", "Development"],
    projectLink: "#",
  },
];

export default function Work() {
  return (
    <div className="min-h-screen bg-zinc-900 py-16 px-4">
      <h2 className="text-4xl text-white font-bold text-center mb-12">Meine Projekte</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {works.map((project, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img
              src={project.imgSrc}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.projectLink ? (
                <a
                  href={project.projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View Project
                </a>
              ) : (
                <span className="text-gray-500">Coming soon</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
