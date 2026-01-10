// ProjectCard.jsx
import React from 'react';

const ProjectCard = () => {
  return (
    <div className="max-w-sm bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
      {/* Project Image Placeholder */}
      <div className="h-40 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
        Project Image
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Project Title name</h2>
        <p className="text-sm text-gray-600 mb-4">
          Project description goes here. This is a brief summary of what the project is about.
        </p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-1">Progress</div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full w-2/3"></div> {/* 66% progress */}
          </div>
        </div>

        {/* View Details Button */}
        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;