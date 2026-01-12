import React from "react";

const Card = ({ name, contact, id, profession }) => {
  return (
    <div className="w-[320px] bg-white rounded-xl shadow-lg p-5 border border-gray-200">
      
      {/* Header */}
      <div className="mb-4 border-b pb-2">
        <h2 className="text-lg font-bold text-gray-800">User Profile</h2>
        <p className="text-sm text-gray-500">Submitted Information</p>
      </div>

      {/* Body */}
      <div className="space-y-2 text-sm text-gray-700">
        <div className="flex justify-between">
          <span className="font-medium">Name:</span>
          <span>{name}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Contact:</span>
          <span>{contact}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">ID:</span>
          <span>{id}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium">Profession:</span>
          <span>{profession}</span>
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="mt-4 flex justify-end gap-2">
        <button className="px-3 py-1 text-sm rounded-md bg-gray-200 hover:bg-gray-300">
          Edit
        </button>
        <button className="px-3 py-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600">
          Delete
        </button>
      </div>
    </div>
  );
};

export default Card;
