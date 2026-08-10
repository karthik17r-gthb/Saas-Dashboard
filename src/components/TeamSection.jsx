import React from 'react';

export default function TeamSection() {
  const members = [
    { name: 'Micheal', role: 'UI/UX Designer', status: 'Online', isOnline: true, img: 'public/Avatar1.png' },
    { name: 'Vincent', role: 'Backend Engineer', status: 'Offline', isOnline: false, img: 'public/Avatar2.png'},
    { name: 'Aravind', role: 'QA Automation', status: 'Online', isOnline: true, img: 'public/Avatar3.png'},
    { name: 'Rohan', role: 'Full-stack developer', status: 'Online', isOnline: true, img: 'public/Avatar4.png'},
    { name: 'Amit kumar', role: 'Backend Engineer', status: 'Offline', isOnline: false, img: 'public/Avatar5.png'},
    { name: 'Vikram singh', role: 'Testing', status: 'Online', isOnline: true, img: 'public/Avatar6.png'},
    { name: 'Rahul', role: 'Phyton developer', status: 'Online', isOnline: true, img: 'public/Avatar7.png'},
    { name: 'George', role: 'Frontend developer', status: 'Offline', isOnline: false, img: 'public/Avatar8.png'},
     ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-900">Team Members</h3>
      <div className="space-y-3.5">
        {members.map((member, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={member.img} alt={member.name} className="h-9 w-9 rounded-xl object-cover" />
                <span className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${member.isOnline ? 'bg-green-500' : 'bg-slate-300'}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 leading-none">{member.name}</p>
                <span className="text-xs text-slate-400 font-medium">{member.role}</span>
              </div>
            </div>
            <span className={`text-xs font-bold ${member.isOnline ? 'text-green-600' : 'text-slate-400'}`}>
              {member.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
