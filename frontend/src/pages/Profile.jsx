import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    bio: "",
    profilePic: "",
    title: "",
    location: "",
    company: "",
    education: "",
    skills: "",
    linkedin: "",
    github: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("https://globalconnectbackend-6.onrender.com/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setUser(data);
        setEditData({
          name: data.name,
          bio: data.bio || "",
          profilePic: data.profilePic || "",
          title: data.title || "",
          location: data.location || "",
          company: data.company || "",
          education: data.education || "",
          skills: Array.isArray(data.skills) ? data.skills.join(", ") : (data.skills || ""),
          linkedin: data.linkedin || "",
          github: data.github || "",
        });
      } catch (err) {
        console.error("❌ Fetch user error:", err);
      }
    };
    if (token) fetchUser();
  }, [token]);

  const handleSaveProfile = async () => {
    try {
      const formData = new FormData();
      for (const key in editData) {
        if (key === "profilePic" && editData.profilePic instanceof File) {
          formData.append("profilePic", editData.profilePic);
        } else {
          formData.append(key, editData[key]);
        }
      }

      const res = await fetch("https://globalconnectbackend-6.onrender.com/api/auth/me", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const updatedUser = await res.json();
      setUser(updatedUser);
      setEditData({
        name: updatedUser.name,
        bio: updatedUser.bio || "",
        profilePic: updatedUser.profilePic || "",
        title: updatedUser.title || "",
        location: updatedUser.location || "",
        company: updatedUser.company || "",
        education: updatedUser.education || "",
        skills: Array.isArray(updatedUser.skills) ? updatedUser.skills.join(", ") : (updatedUser.skills || ""),
        linkedin: updatedUser.linkedin || "",
        github: updatedUser.github || "",
      });
      setIsEditing(false);
    } catch (err) {
      console.error("❌ Update error:", err);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setEditData({ ...editData, profilePic: file });
  };

  if (!user) return <p className="text-center text-gray-600 mt-10">Loading profile...</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="bg-white shadow-md rounded-2xl p-8 flex flex-col md:flex-row gap-8 border border-gray-200">
        
        {/* Profile Picture */}
        <div className="flex-shrink-0 text-center md:text-left">
          <img
            src={
              isEditing
                ? editData.profilePic instanceof File
                  ? URL.createObjectURL(editData.profilePic)
                  : editData.profilePic
                : user.profilePic
            }
            alt={user.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-blue-100 shadow-md mx-auto md:mx-0"
          />
          {isEditing && (
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="mt-3 block w-full text-sm text-gray-500"
            />
          )}
        </div>

        {/* Profile Details */}
        <div className="flex-1 flex flex-col gap-4">
          {isEditing ? (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="text"
                placeholder="Title / Headline"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="text"
                placeholder="Location"
                value={editData.location}
                onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="text"
                placeholder="Company / Organization"
                value={editData.company}
                onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="text"
                placeholder="Education"
                value={editData.education}
                onChange={(e) => setEditData({ ...editData, education: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <textarea
                placeholder="Bio"
                value={editData.bio}
                onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="text"
                placeholder="Skills (comma separated)"
                value={editData.skills}
                onChange={(e) => setEditData({ ...editData, skills: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="url"
                placeholder="LinkedIn URL"
                value={editData.linkedin}
                onChange={(e) => setEditData({ ...editData, linkedin: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <input
                type="url"
                placeholder="GitHub URL"
                value={editData.github}
                onChange={(e) => setEditData({ ...editData, github: e.target.value })}
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-300 outline-none"
              />
              <div className="flex gap-3 mt-3">
                <button
                  onClick={handleSaveProfile}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg shadow"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-lg text-gray-600">{editData.title || "No title"}</p>
              <p className="text-gray-600">{editData.location || "No location"}</p>
              <p className="text-gray-600">{editData.company || "No company"}</p>
              <p className="text-gray-600">{editData.education || "No education"}</p>
              <p className="mt-3 text-gray-700">{editData.bio || "No bio yet."}</p>
              <p className="mt-2 text-gray-700">
                <span className="font-semibold">Skills:</span> {editData.skills || "None"}
              </p>
              <div className="flex gap-6 mt-3">
                {editData.linkedin && (
                  <a
                    href={editData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    LinkedIn
                  </a>
                )}
                {editData.github && (
                  <a
                    href={editData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-800 hover:underline"
                  >
                    GitHub
                  </a>
                )}
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
              >
                Edit Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
