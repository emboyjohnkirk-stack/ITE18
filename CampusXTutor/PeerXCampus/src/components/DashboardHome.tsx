import { User } from '../App';
import { getUserById, getSkillById } from '../lib/mockData';
import { Calendar, Award, Users, TrendingUp, Clock, CheckCircle, Search } from 'lucide-react';
import libraryBg from 'figma:asset/9b39fd143f1f98c66c8feb9b56fdc18f441cbc5d.png';
import { useApp } from '../context/AppContext';

interface DashboardHomeProps {
  user: User;
  onNavigate: (tab: string) => void;
}

export function DashboardHome({ user, onNavigate }: DashboardHomeProps) {
  // Get data from context for real-time updates
  const { sessions, skills } = useApp();
  
  // Get user's sessions
  const mySessions = sessions.filter(
    s => s.tutorId === user.id || s.studentId === user.id
  );

  const upcomingSessions = mySessions.filter(
    s => s.status === 'scheduled' || s.status === 'pending'
  );

  const completedSessions = mySessions.filter(s => s.status === 'completed');

  // Get user's skills from context
  const mySkills = skills.filter(s => s.userId === user.id);

  const stats = [
    {
      label: 'Upcoming Sessions',
      value: upcomingSessions.length,
      icon: Calendar,
      color: 'bg-blue-500',
    },
    {
      label: 'Completed Sessions',
      value: completedSessions.length,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      label: 'Skills Shared',
      value: mySkills.length,
      icon: Award,
      color: 'bg-purple-500',
    },
    {
      label: 'Total Hours',
      value: completedSessions.reduce((acc, s) => acc + s.duration, 0) / 60,
      icon: Clock,
      color: 'bg-orange-500',
      suffix: 'hrs',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src={libraryBg}
          alt="Dashboard Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/90 to-teal-600/90"></div>
        <div className="relative p-8 text-white">
          <h2 className="text-white mb-2">
            Welcome back, {user.name.split(' ')[0]}! 👋
          </h2>
          <p className="text-emerald-100 max-w-2xl text-lg">
            {mySkills.length > 0 
              ? `You're sharing ${mySkills.length} skill${mySkills.length > 1 ? 's' : ''} with the community. Keep up the great work!`
              : "Start your journey by adding skills you'd like to share or find a tutor to help you learn something new."}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-gray-900">
                    {stat.value}
                    {stat.suffix && <span className="text-gray-600"> {stat.suffix}</span>}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upcoming Sessions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-900">Upcoming Sessions</h3>
            <Calendar className="w-5 h-5 text-emerald-600" />
          </div>

          {upcomingSessions.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No upcoming sessions</p>
              <p className="text-gray-500">Schedule a session to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingSessions.slice(0, 3).map((session) => {
                const isTutor = session.tutorId === user.id;
                const otherUser = getUserById(
                  isTutor ? session.studentId : session.tutorId
                );
                const skill = getSkillById(session.skillId);
                const dateTime = new Date(session.dateTime);

                return (
                  <div
                    key={session.id}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                      <Users className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 mb-1">
                        {skill?.skillName}
                      </p>
                      <p className="text-gray-600 mb-2">
                        {isTutor ? 'Teaching' : 'Learning from'} {otherUser?.name}
                      </p>
                      <div className="flex items-center gap-4 text-gray-600">
                        <span>
                          {dateTime.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                        <span>
                          {dateTime.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </span>
                        <span className="text-gray-500">
                          {session.duration} min
                        </span>
                      </div>
                      {session.status === 'pending' && (
                        <span className="inline-block mt-2 px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* My Skills */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-900">My Skills</h3>
            <Award className="w-5 h-5 text-emerald-600" />
          </div>

          {mySkills.length === 0 ? (
            <div className="text-center py-8">
              <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No skills added yet</p>
              <p className="text-gray-500">Add skills to start tutoring</p>
            </div>
          ) : (
            <div className="space-y-3">
              {mySkills.map((skill) => (
                <div
                  key={skill.id}
                  className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-100"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-gray-900">{skill.skillName}</p>
                    <span className="px-2 py-1 bg-white text-emerald-600 rounded text-xs capitalize">
                      {skill.proficiencyLevel}
                    </span>
                  </div>
                  <p className="text-gray-600">{skill.description}</p>
                  <div className="mt-2">
                    <span className="inline-block px-2 py-1 bg-white text-gray-700 rounded-full text-xs">
                      {skill.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <button 
            onClick={() => onNavigate('find')}
            className="flex items-center gap-3 p-4 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors text-left"
          >
            <Search className="w-8 h-8 text-emerald-600" />
            <div>
              <p className="text-gray-900">Find a Tutor</p>
              <p className="text-gray-600 text-sm">Browse available tutors</p>
            </div>
          </button>
          <button 
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-3 p-4 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors text-left"
          >
            <Award className="w-8 h-8 text-teal-600" />
            <div>
              <p className="text-gray-900">Add Skills</p>
              <p className="text-gray-600 text-sm">Share your expertise</p>
            </div>
          </button>
          <button 
            onClick={() => onNavigate('sessions')}
            className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left"
          >
            <TrendingUp className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-gray-900">View Sessions</p>
              <p className="text-gray-600 text-sm">Track your sessions</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}