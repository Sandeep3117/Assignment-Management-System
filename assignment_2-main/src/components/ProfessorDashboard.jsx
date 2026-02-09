import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ProfessorDashboard() {
  const { assignments, createAssignment, submissions, logout, auth } = useApp();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [driveLink, setDriveLink] = useState("");
  const [subject, setSubject] = useState("");
  const [isGroup, setIsGroup] = useState(false);
  const [openCard, setOpenCard] = useState(null); // Which assignment is expanded

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title || !desc || !subject) {
      alert("Please fill in all fields");
      return;
    }

    createAssignment({ subject, title, description: desc, driveLink, isGroup });

    // Reset fields
    setTitle("");
    setDesc("");
    setDriveLink("");
    setSubject("");
    setIsGroup(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, Prof. {auth?.name || "User"}
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Assignment Creation Form */}
      <form
        onSubmit={handleCreate}
        className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6 mb-10"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Create New Assignment
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded"
          />
        </div>

        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="border p-2 rounded w-full my-3"
        />

        <input
          type="text"
          placeholder="Assignment Drive Link"
          value={driveLink}
          onChange={(e) => setDriveLink(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        />

        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            checked={isGroup}
            onChange={() => setIsGroup((p) => !p)}
            className="mr-2"
          />
          <label>Group Assignment</label>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Create Assignment
        </button>
      </form>

      {/* Assignments List */}
      <div className="w-full max-w-4xl flex flex-col gap-6">
        {assignments.length === 0 ? (
          <p className="text-gray-500 text-center">
            No assignments created yet.
          </p>
        ) : (
          assignments
            .filter((a) => a.createdBy === String(auth?.id))
            .map((a) => {
              const relatedSubs = Object.values(submissions[a.id] || {});

              const isOpen = openCard === a.id;

              return (
                <div
                  key={a.id}
                  className="bg-white shadow-md rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl"
                >
                  {/* Assignment Header */}
                  <div
                    className="flex justify-between items-center p-5 cursor-pointer bg-blue-50"
                    onClick={() => setOpenCard(isOpen ? null : a.id)}
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {a.title}
                      </h3>
                      <p className="text-sm text-gray-600">{a.subject}</p>
                    </div>
                    <button className="text-sm text-blue-600 underline">
                      {isOpen ? "Hide Submissions" : "View Submissions"}
                    </button>
                  </div>

                  {/* Collapsible Section */}
                  {isOpen && (
                    <div className="p-5 border-t bg-white">
                      <p className="text-gray-700 mb-2">
                        <strong>Description:</strong> {a.description}
                      </p>
                      {a.driveLink && (
                        <p className="mb-3">
                          <a
                            href={a.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline hover:text-blue-800"
                          >
                            Assignment Link
                          </a>
                        </p>
                      )}
                      <p className="text-sm text-gray-500 mb-4">
                        Created at: {new Date(a.createdAt).toLocaleString()}
                      </p>

                      {/* Submissions Section */}
                      <div className="mt-4">
                        <h4 className="font-semibold text-gray-700 mb-2">
                          Submissions ({relatedSubs.length})
                        </h4>
                        {relatedSubs.length === 0 ? (
                          <p className="text-gray-500 italic">
                            No submissions yet.
                          </p>
                        ) : (
                          <ul className="space-y-2">
                            {relatedSubs.map((s, idx) => (
                              <li
                                key={idx}
                                className="text-gray-700 text-sm flex justify-between items-center border-b pb-1"
                              >
                                <span>
                                  <strong>{s.studentName}:</strong>{" "}
                                  {s.drivePostLink ? (
                                    <a
                                      href={s.drivePostLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-blue-600 underline hover:text-blue-800"
                                    >
                                      View Submission
                                    </a>
                                  ) : (
                                    <span className="text-gray-500 italic">
                                      No link provided
                                    </span>
                                  )}
                                </span>
                                <span className="text-xs text-gray-400">
                                  {new Date(s.timestamp).toLocaleString()}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
        )}
      </div>
    </div>
  );
}
