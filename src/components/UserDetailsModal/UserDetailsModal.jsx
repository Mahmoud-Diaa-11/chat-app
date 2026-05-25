import React from "react";
import assets from "../../assets/assets";

function UserDetailsModal({ user, onClose }) {
  if (!user) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-slate-900/90 rounded-lg p-6 w-11/12 max-w-md animate-fade-in transform transition-transform hover:scale-[1.02]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 cursor-pointer"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex flex-col items-center text-center">
          <img
            src={user.avatar || assets.profile}
            alt="avatar"
            className="w-24 h-24 rounded-full mb-4 border border-white/10 shadow-lg"
          />
          <p className="text-white text-xl font-medium">{user.name}</p>
          <p className="text-slate-400 mt-2 max-w-[260px]">{user.bio || "No bio provided"}</p>
          {user.email && (
            <p className="text-slate-300 mt-2 text-sm">{user.email}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDetailsModal;
