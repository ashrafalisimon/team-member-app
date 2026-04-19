import React from 'react'
import MemberProfile from './components/MemberProfile';


const members = [
  {
    id: 1,
    name: "Ahsan Rahman",
    role: "Software Engineer",
    image: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    id: 3,
    name: "Tanvir Hossain",
    role: "Backend Developer",
    image: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    id: 4,
    name: "Farzana Akter",
    role: "Frontend Developer",
    image: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    id: 5,
    name: "Mahmudul Hasan",
    role: "DevOps Engineer",
    image: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    id: 6,
    name: "Sadia Islam",
    role: "QA Engineer",
    image: "https://randomuser.me/api/portraits/women/6.jpg"
  },
  {
    id: 7,
    name: "Rafiul Karim",
    role: "Project Manager",
    image: "https://randomuser.me/api/portraits/men/7.jpg"
  },
  {
    id: 8,
    name: "Mim Chowdhury",
    role: "Business Analyst",
    image: "https://randomuser.me/api/portraits/women/8.jpg"
  },
  {
    id: 9,
    name: "Shakib Ahmed",
    role: "Mobile App Developer",
    image: "https://randomuser.me/api/portraits/men/9.jpg"
  },
  {
    id: 10,
    name: "Tania Sultana",
    role: "HR Manager",
    image: "https://randomuser.me/api/portraits/women/10.jpg"
  },
  {
    id: 11,
    name: "Imran Khan",
    role: "Cyber Security Specialist",
    image: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    id: 12,
    name: "Lubna Yasmin",
    role: "Database Administrator",
    image: "https://randomuser.me/api/portraits/women/12.jpg"
  }
];


const App = () => {
  return (
    <div className='min-h-screen p-6 max-w-screen mx-auto'>
      <h1 className='text-3xl font-bold text-center text-blue-600 mb-6'>Team Members List App</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {/* profile cards */}
        {
          members.map(member => (<MemberProfile key={member.id} name={member.name} role={member.role} image={member.image} />))
        }
      </div>
    </div>
  )
}

export default App