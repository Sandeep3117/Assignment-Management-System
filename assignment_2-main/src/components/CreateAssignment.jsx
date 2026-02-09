// // src/components/CreateAssignment.jsx
// import React, { useState } from "react";
// import { useApp } from "../context/AppContext";

// export default function CreateAssignment() {
//   const { user, addAssignment } = useApp();
//   const [title, setTitle] = useState("");
//   const [driveLink, setDriveLink] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!title || !driveLink) {
//       alert("Please fill out both fields before posting.");
//       return;
//     }

//     addAssignment({
//       title,
//       driveLink,
//       professor: user.email,
//     });

//     setTitle("");
//     setDriveLink("");
//     alert("✅ Assignment posted successfully!");
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow mb-8">
//       <h2 className="text-lg font-semibold mb-4 text-gray-700">
//         Create New Assignment
//       </h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           placeholder="Assignment Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//         />

//         <input
//           type="text"
//           placeholder="Drive Link (Assignment File)"
//           value={driveLink}
//           onChange={(e) => setDriveLink(e.target.value)}
//           className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//         />

//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           Post Assignment
//         </button>
//       </form>
//     </div>
//   );
// }
