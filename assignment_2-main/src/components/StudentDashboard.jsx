import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function StudentDashboard() {
  const {
    auth,
    assignments,
    submitAssignment,
    submissions,
    logout,
    deleteSubmission,
  } = useApp();
  const [openCardId, setOpenCardId] = useState(null);
  const [driveLinks, setDriveLinks] = useState({});

  if (!auth) return <div>Please login first.</div>;
  if (!assignments.length)
    return <div className="text-center mt-10">No assignments yet!</div>;

  const handleToggle = (id) => {
    setOpenCardId((prev) => (prev === id ? null : id));
  };

  const handleSubmit = (a) => {
    const link = driveLinks[a.id];
    if (!link?.trim()) {
      alert("Please enter your Drive link before submitting.");
      return;
    }
    submitAssignment(a.id, auth.id, link);
    setDriveLinks((prev) => ({ ...prev, [a.id]: "" }));
  };

  const handleDelete = (assignmentId) => {
    if (window.confirm("Are you sure you want to delete your submission?")) {
      deleteSubmission(assignmentId, auth.id);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto relative">
      {/* Logout button */}
      <button
        onClick={logout}
        className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
      >
        Logout
      </button>

      <h1 className="text-2xl font-bold mb-8 text-center text-blue-700">
        Welcome, {auth.name}! 🎓
      </h1>

      {/* Card list view */}
      <div className="flex flex-col gap-6">
        {assignments.map((a) => {
          const isOpen = openCardId === a.id;
          const hasSubmitted = submissions[a.id]?.[auth.id]?.submitted;
          const submission = submissions[a.id]?.[auth.id];

          return (
            <div
              key={a.id}
              className={`bg-white shadow-md rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg ${
                isOpen ? "scale-[1.01]" : ""
              }`}
            >
              {/* Card header section */}
              <div
                onClick={() => handleToggle(a.id)}
                className="cursor-pointer"
              >
                <img
                  src="https://img.freepik.com/free-vector/hand-drawn-flat-design-stack-books-illustration_23-2149341898.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="subject"
                  className="w-full h-52 object-cover"
                />
                <div className="p-4 text-center">
                  <h2 className="text-lg font-bold text-gray-800">
                    {a.subject || "Untitled Subject"}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Professor: {a.professorName || "Unknown"}
                  </p>
                </div>
              </div>

              {/* Expanded content */}
              <div
                className={`transition-all overflow-hidden ${
                  isOpen ? "max-h-[500px] p-4" : "max-h-0 p-0"
                } bg-gray-50 border-t border-gray-200 text-sm text-gray-700`}
              >
                {isOpen && (
                  <>
                    <p>
                      <strong>Assignment:</strong> {a.title || "No title"}
                    </p>
                    <p>
                      <strong>Description:</strong>{" "}
                      {a.description || "No details"}
                    </p>
                    <p>
                      <strong>Type:</strong>{" "}
                      {a.isGroup ? "Group" : "Individual"}
                    </p>
                    <p>
                      <strong>Assignment Drive Link:</strong>{" "}
                      <a
                        href={a.driveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        Open
                      </a>
                    </p>

                    {/* Submission Section */}
                    <div className="mt-3">
                      {hasSubmitted ? (
                        <div className="flex flex-col gap-2">
                          <p className="text-green-600 font-semibold">
                            ✅ Submitted on{" "}
                            {new Date(submission.timestamp).toLocaleString()}
                          </p>
                          <a
                            href={submission.drivePostLink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 underline"
                          >
                            View My Submission
                          </a>
                          <button
                            onClick={() => handleDelete(a.id)}
                            className="bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                          >
                            Delete Submission
                          </button>
                        </div>
                      ) : (
                        <>
                          <input
                            type="url"
                            value={driveLinks[a.id] || ""}
                            onChange={(e) =>
                              setDriveLinks((prev) => ({
                                ...prev,
                                [a.id]: e.target.value,
                              }))
                            }
                            placeholder="Enter your submission link..."
                            className="w-full border border-gray-300 rounded-lg p-2 mb-2"
                          />
                          <button
                            onClick={() => handleSubmit(a)}
                            className="w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition"
                          >
                            Submit Assignment
                          </button>
                        </>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
