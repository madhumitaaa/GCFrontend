import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaBuilding, FaMapMarkerAlt, FaBriefcase, FaBookmark } from "react-icons/fa";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newJob, setNewJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    skills: "",
  });

  const token = localStorage.getItem("token");
  if (token) axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://globalconnectbackend-6.onrender.com/api/jobs");
      setJobs(res.data.results || res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch applied and saved jobs for current user
  const fetchUserJobs = async () => {
    if (!token) return;
    try {
      const res = await axios.get("https://globalconnectbackend-6.onrender.com/api/user/jobs"); // backend route should return { appliedJobs, savedJobs }
      setAppliedJobs(res.data.appliedJobs || []);
      setSavedJobs(res.data.savedJobs || []);
    } catch (err) {
      console.error("Error fetching user jobs:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchUserJobs();
  }, []);

  // Apply to job
  const handleApply = async (id) => {
    try {
      await axios.post(`https://globalconnectbackend-6.onrender.com/api/jobs/${id}/apply`);
      alert("Applied successfully!");
      setAppliedJobs([...appliedJobs, id]);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Apply failed");
    }
  };

  // Save/Unsave job
  const handleSave = async (id) => {
    try {
      const res = await axios.post(`https://globalconnectbackend-6.onrender.com/api/jobs/${id}/save`);
      if (res.data.saved) setSavedJobs([...savedJobs, id]);
      else setSavedJobs(savedJobs.filter((jobId) => jobId !== id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Save failed");
    }
  };

  // Create new job
  const handleCreateJob = async () => {
    try {
      const payload = {
        ...newJob,
        skills: newJob.skills.split(",").map((s) => s.trim().toLowerCase()),
      };
      const res = await axios.post("https://globalconnectbackend-6.onrender.com/api/jobs", payload);
      setJobs([res.data, ...jobs]);
      setNewJob({ title: "", company: "", location: "", description: "", skills: "" });
      alert("Job posted successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to post job");
    }
  };

  if (loading) return <div className="p-8">Loading jobs...</div>;

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-extrabold text-gray-800 flex items-center gap-2">
        <FaBriefcase className="text-blue-600" /> Job Listings
      </h1>

      {/* New Job Form */}
      {token && (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-bold text-gray-700">Post a New Job</h2>
          <input
            placeholder="Job Title"
            value={newJob.title}
            onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
            className="w-full border rounded p-2"
          />
          <input
            placeholder="Company"
            value={newJob.company}
            onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
            className="w-full border rounded p-2"
          />
          <input
            placeholder="Location"
            value={newJob.location}
            onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
            className="w-full border rounded p-2"
          />
          <textarea
            placeholder="Description"
            value={newJob.description}
            onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
            className="w-full border rounded p-2"
          />
          <input
            placeholder="Skills (comma separated)"
            value={newJob.skills}
            onChange={(e) => setNewJob({ ...newJob, skills: e.target.value })}
            className="w-full border rounded p-2"
          />
          <button
            onClick={handleCreateJob}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Post Job
          </button>
        </div>
      )}

      {/* Jobs Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 relative"
          >
            <h2 className="font-bold text-xl text-gray-900 mb-2">{job.title}</h2>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <span className="flex items-center gap-1">
                <FaBuilding className="text-blue-600" /> {job.company}
              </span>
              <span className="flex items-center gap-1">
                <FaMapMarkerAlt className="text-blue-600" /> {job.location}
              </span>
            </div>
            <p className="text-gray-700 mb-5">{job.description}</p>

            <div className="flex gap-2">
              <button
                onClick={() => handleApply(job._id)}
                disabled={appliedJobs.includes(job._id)}
                className={`flex-1 ${
                  appliedJobs.includes(job._id)
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                } text-white py-2.5 rounded-lg font-medium transition`}
              >
                {appliedJobs.includes(job._id) ? "Applied" : "Apply"}
              </button>

              <button
                onClick={() => handleSave(job._id)}
                className="bg-gray-200 p-2 rounded-lg hover:bg-gray-300 transition"
              >
                <FaBookmark
                  className={savedJobs.includes(job._id) ? "text-blue-600" : "text-gray-500"}
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
