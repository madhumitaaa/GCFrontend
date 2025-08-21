import React from "react";
import { FaHeart, FaRegComment, FaShare, FaUserPlus } from "react-icons/fa";

const PostCard = ({ post, onLike, onAddComment, onShare, onConnect, isConnected }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mb-6 border border-gray-100 hover:shadow-xl transition">
      {/* Author */}
      <div className="font-bold text-lg text-gray-800 mb-2">{post.author}</div>

      {/* Content */}
      <div className="text-gray-700 leading-relaxed mb-3">{post.content}</div>

      {/* Image */}
      {post.image && (
        <div className="mb-4">
          <img
            src={post.image}
            alt="Post"
            className="rounded-lg max-h-72 w-full object-cover shadow-sm"
          />
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-6 items-center mt-4 text-gray-600">
        {/* Like */}
        <button
          onClick={() => onLike(post.id)}
          className="flex items-center gap-2 hover:text-red-500 transition"
        >
          <FaHeart /> <span>{post.likes}</span>
        </button>

        {/* Comment */}
        <button
          onClick={() => {
            const comment = prompt("Enter your comment:");
            if (comment) onAddComment(post.id, comment);
          }}
          className="flex items-center gap-2 hover:text-blue-500 transition"
        >
          <FaRegComment /> <span>{post.comments.length}</span>
        </button>

        {/* Share */}
        <button
          onClick={() => onShare(post.id)}
          className="flex items-center gap-2 hover:text-green-500 transition"
        >
          <FaShare /> <span>{post.shares}</span>
        </button>

        {/* Connect */}
        <button
          onClick={() => !isConnected && onConnect && onConnect(post.author)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium shadow-sm transition
            ${
              isConnected
                ? "bg-purple-400 text-white cursor-not-allowed"
                : "bg-purple-100 text-purple-600 hover:bg-purple-200"
            }`}
          disabled={isConnected}
        >
          <FaUserPlus /> {isConnected ? "Connected" : "Connect"}
        </button>
      </div>

      {/* Comments list */}
      {post.comments.length > 0 && (
        <div className="mt-4 space-y-2">
          {post.comments.map((c) => (
            <div key={c.id} className="text-sm text-gray-700 border-t pt-2">
              <span className="font-semibold text-gray-800">{c.author}:</span>{" "}
              {c.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostCard;
