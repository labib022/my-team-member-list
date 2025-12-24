import React from 'react';

const MembersProfile = ({ name, role, img }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-300 p-5 hover:-translate-y-2 transition-all duration-200 ease-in-out cursor-pointer hover:ring-2 ring-pink-400">
      <img
        src={img}
        alt=""
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
      />
      <p className="text-xl font-semibold text-center text-gray-900">{name}</p>

      <p className="text-center text-gray-700">{role}</p>
    </div>
  );
};

export default MembersProfile;
