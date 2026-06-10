import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Task Manager Platform
          </h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Organize your work, track progress, and manage daily tasks
            efficiently. Stay productive by creating, updating, and
            monitoring tasks in one centralized platform.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Use Our Task Manager?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-600 mb-3">
                Create Tasks
              </h3>
              <p className="text-gray-600">
                Quickly add tasks with titles and descriptions to keep
                track of your work and personal goals.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold text-green-600 mb-3">
                Track Progress
              </h3>
              <p className="text-gray-600">
                Monitor task status such as Pending, In Progress, and
                Completed to stay organized.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold text-purple-600 mb-3">
                Manage Efficiently
              </h3>
              <p className="text-gray-600">
                Update, edit, or delete tasks anytime and maintain a
                clean workflow.
              </p>
            </div>
          </div>
        </div>

        {/* Purpose Section */}
        <div className="mt-20 bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Purpose of the Platform
          </h2>

          <p className="text-gray-600 leading-8">
            The Task Manager Platform is designed to help individuals,
            students, and professionals organize their daily activities
            and improve productivity. By maintaining a structured list
            of tasks, users can prioritize work, track progress, meet
            deadlines, and achieve their goals more effectively.
          </p>
        </div>

       
        
      </div>
    </div>
  );
}

export default Home;