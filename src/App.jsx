import React from 'react';
import MembersProfile from './Components/MembersProfile';

const App = () => {
  const members = [
    {
      id: 1,
      name: 'John Doe',
      role: 'Front End Devloper',
      img: 'https://randomuser.me/api/portraits/men/2.jpg',
    },
    {
      id: 2,
      name: 'Alice Hunter',
      role: 'Front End Devloper',
      img: 'https://randomuser.me/api/portraits/men/3.jpg',
    },
    {
      id: 3,
      name: 'Pablo',
      role: 'Back End Devloper',
      img: 'https://randomuser.me/api/portraits/men/4.jpg',
    },
    {
      id: 4,
      name: 'Dipjol',
      role: 'MERN Devloper',
      img: 'https://randomuser.me/api/portraits/men/5.jpg',
    },
    {
      id: 5,
      name: 'Dybala',
      role: 'MERN Devloper',
      img: 'https://randomuser.me/api/portraits/men/6.jpg',
    },
    {
      id: 6,
      name: 'Maria',
      role: 'Full Satck Devloper',
      img: 'https://randomuser.me/api/portraits/men/7.jpg',
    },
    {
      id: 7,
      name: 'Valvarde',
      role: 'Full Satck Devloper',
      img: 'https://randomuser.me/api/portraits/men/9.jpg',
    },
    {
      id: 8,
      name: 'Emran',
      role: 'Full Satck Devloper',
      img: 'https://randomuser.me/api/portraits/men/10.jpg',
    },
  ];
  return (
    <div className="max-w-screen-xl min-h-screen p-6 mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
        Team Members List App
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* profile cards */}
        {members.map((member) => (
          <MembersProfile
            key={member.id}
            name={member.name}
            role={member.role}
            img={member.img}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
