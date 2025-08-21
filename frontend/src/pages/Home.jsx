import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaComments, FaBriefcase, FaRocket } from "react-icons/fa";
import PostCard from "../components/PostCard";

export default function Home() {
  const [currentView, setCurrentView] = useState("feed");
  const [search, setSearch] = useState("");
  const [connectedAuthors, setConnectedAuthors] = useState([]);

  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Alice Johnson",
      content: "Just finished a big project!",
      image: null,
      likes: 0,
      comments: [],
      shares: 0,
    },
    {
      id: 2,
      author: "Bob Smith",
      content: "Check out this view!",
      image: "https://via.placeholder.com/400x250",
      likes: 0,
      comments: [],
      shares: 0,
    },
  ]);

  const [newPostText, setNewPostText] = useState("");
  const [newPostImage, setNewPostImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setNewPostImage(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    if (!newPostText && !newPostImage) return;
    const newPost = {
      id: Date.now(),
      author: "You",
      content: newPostText,
      image: newPostImage,
      likes: 0,
      comments: [],
      shares: 0,
    };
    setPosts([newPost, ...posts]);
    setNewPostText("");
    setNewPostImage(null);
  };

  const handleLike = (id) => {
    setPosts(posts.map((post) => (post.id === id ? { ...post, likes: post.likes + 1 } : post)));
  };

  const handleShare = (id) => {
    const originalPost = posts.find((post) => post.id === id);
    if (!originalPost) return;
    const sharedPost = {
      ...originalPost,
      id: Date.now(),
      author: `You (shared from ${originalPost.author})`,
      shares: 0,
    };
    setPosts([sharedPost, ...posts]);
    setPosts(posts.map((post) => (post.id === id ? { ...post, shares: post.shares + 1 } : post)));
  };

  const handleAddComment = (postId, text) => {
    if (!text.trim()) return;
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, { id: Date.now(), author: "You", text }] }
          : post
      )
    );
  };

  const handleConnect = (author) => {
    if (connectedAuthors.includes(author)) return;
    setConnectedAuthors([...connectedAuthors, author]);
    alert(`You sent a connection request to ${author}`);
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.author.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Welcome to <span className="text-blue-600">Global Connect</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl">
          A platform where you can chat, find jobs, and connect with people across the globe.
        </p>
        <div className="mt-6 flex gap-4">
          <Link
            to="/chat"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Start Chatting
          </Link>
          <Link
            to="/jobs"
            className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-lg shadow hover:bg-blue-50 transition"
          >
            Explore Jobs
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose <span className="text-blue-600">Global Connect</span>?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaUsers className="text-blue-600 text-3xl mb-4" />
            <h3 className="font-semibold text-lg text-gray-800">Community</h3>
            <p className="text-gray-600 mt-2">
              Connect with like-minded people and grow your network.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaComments className="text-blue-600 text-3xl mb-4" />
            <h3 className="font-semibold text-lg text-gray-800">Real-time Chat</h3>
            <p className="text-gray-600 mt-2">
              Stay connected with instant, secure, and easy-to-use chat.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaBriefcase className="text-blue-600 text-3xl mb-4" />
            <h3 className="font-semibold text-lg text-gray-800">Job Opportunities</h3>
            <p className="text-gray-600 mt-2">
              Discover career opportunities tailored to your skills.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaRocket className="text-blue-600 text-3xl mb-4" />
            <h3 className="font-semibold text-lg text-gray-800">Growth</h3>
            <p className="text-gray-600 mt-2">
              Level up your career with resources and global exposure.
            </p>
          </div>
        </div>
      </section>

      {/* --- Post System Section --- */}
      <section className="py-16 px-6 bg-gradient-to-r from-white via-blue-50 to-white">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Community <span className="text-blue-600">Feed</span>
        </h2>

        {/* Search */}
        <div className="mb-6 max-w-3xl mx-auto">
          <input
            type="text"
            placeholder="Search posts..."
            className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Create Post */}
        <div className="bg-white shadow rounded p-4 max-w-3xl mx-auto mb-8">
          <textarea
            placeholder="What's on your mind?"
            className="w-full border rounded p-2 mb-2 outline-none"
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
          />
          {newPostImage && (
            <div className="mb-2">
              <img src={newPostImage} alt="Preview" className="max-h-60 rounded" />
            </div>
          )}
          <div className="flex items-center gap-2">
            <label className="cursor-pointer bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
              Add Image
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
            <button onClick={handlePost} className="bg-blue-600 text-white px-4 py-2 rounded">
              Post
            </button>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-6 max-w-3xl mx-auto">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onShare={handleShare}
              onAddComment={handleAddComment}
              onConnect={handleConnect}
            />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-center text-white mt-12">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="mb-6 text-blue-100">Join Global Connect today and unlock endless opportunities.</p>
        <Link
          to="/profile/1"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg shadow hover:bg-blue-50 transition font-medium"
        >
          Go to Profile
        </Link>
      </section>
    </div>
  );
}
