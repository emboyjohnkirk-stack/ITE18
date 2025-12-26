import { useState, useEffect } from 'react';
import { User } from '../App';
import { categories } from '../lib/mockData';
import { User as UserIcon, Award, Edit, Plus, X, Trash2, Mail, MapPin, Calendar, Star } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import libraryBg from 'figma:asset/9b39fd143f1f98c66c8feb9b56fdc18f441cbc5d.png';
import { useApp } from '../context/AppContext';

interface MyProfileProps {
  user: User;
  isTutor?: boolean;
}

export function MyProfile({ user, isTutor }: MyProfileProps) {
  const { updateUser, skills, addSkill, deleteSkill, users } = useApp();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [profileData, setProfileData] = useState({
    bio: user.bio || '',
  });

  const [newSkill, setNewSkill] = useState({
    skillName: '',
    category: 'Programming',
    description: '',
    proficiencyLevel: 'intermediate' as 'beginner' | 'intermediate' | 'advanced' | 'expert',
  });

  // Get the latest user data from AppContext
  const currentUser = users.find(u => u.id === user.id) || user;

  // Get user's skills from context
  const mySkills = skills.filter(s => s.userId === user.id);

  // Update profile data when user prop changes
  useEffect(() => {
    setProfileData({
      bio: currentUser.bio || '',
    });
  }, [currentUser]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Update user in context
    updateUser(user.id, {
      bio: profileData.bio,
    });
    
    toast.success('Profile updated successfully!');
    setIsEditingProfile(false);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create new skill with unique ID
    const newSkillData = {
      id: `skill-${Date.now()}`,
      userId: user.id,
      skillName: newSkill.skillName,
      category: newSkill.category,
      description: newSkill.description,
      proficiencyLevel: newSkill.proficiencyLevel,
    };
    
    // Add to context
    addSkill(newSkillData);
    
    toast.success(`${newSkill.skillName} added to your skills!`);
    setIsAddingSkill(false);
    setNewSkill({
      skillName: '',
      category: 'Programming',
      description: '',
      proficiencyLevel: 'intermediate',
    });
  };

  const handleDeleteSkill = (skillId: string, skillName: string) => {
    deleteSkill(skillId);
    toast.success(`${skillName} removed from your skills`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2 text-4xl">My Profile</h2>
        <p className="text-gray-600 text-lg">
          Manage your profile and showcase your skills
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Hero Background with Image */}
        <div className="relative h-48">
          <img
            src={libraryBg}
            alt="Profile Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/90 via-emerald-500/80 to-teal-500/90"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0xLjEwNS44OTUtMiAyLTJoMmMxLjEwNSAwIDIgLjg5NSAyIDJ2MmMwIDEuMTA1LS44OTUgMi0yIDJoLTJjLTEuMTA1IDAtMi0uODk1LTItMnYtMnpNMTggMzRjMC0xLjEwNS44OTUtMiAyLTJoMmMxLjEwNSAwIDIgLjg5NSAyIDJ2MmMwIDEuMTA1LS44OTUgMi0yIDJoLTJjLTEuMTA1IDAtMi0uODk1LTItMnYtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        </div>

        <div className="px-8 pb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-end gap-6 -mt-20 mb-8">
            {/* Avatar */}
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-40 h-40 rounded-2xl border-4 border-white shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <Star className="w-6 h-6 text-white fill-white" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <h2 className="text-gray-900 mb-2 text-3xl">{user.name}</h2>
              <div className="flex flex-wrap gap-4 mb-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <UserIcon className="w-5 h-5 text-emerald-600" />
                  <span className="capitalize text-lg">{user.role}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-5 h-5 text-emerald-600" />
                  <span className="text-lg">{user.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                  Verified Student
                </span>
                <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm">
                  Active Member
                </span>
              </div>
            </div>

            {/* Edit Button */}
            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              <Edit className="w-5 h-5" />
              Edit Profile
            </button>
          </div>

          {/* Profile Content */}
          {isEditingProfile ? (
            <form onSubmit={handleUpdateProfile} className="space-y-6 bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div>
                <label className="block text-gray-700 mb-2 text-lg">Bio</label>
                <textarea
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  rows={5}
                  placeholder="Tell others about yourself and your expertise..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none text-lg"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors text-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-gradient-to-r from-gray-50 to-emerald-50 p-6 rounded-xl border border-gray-200">
              <h3 className="text-gray-900 mb-3 text-xl flex items-center gap-2">
                <Award className="w-6 h-6 text-emerald-600" />
                About Me
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                {user.bio || 'No bio yet. Click "Edit Profile" to add information about yourself.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Award className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-gray-900 text-2xl">My Skills</h3>
          </div>
          <button
            onClick={() => setIsAddingSkill(true)}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
          >
            <Plus className="w-5 h-5" />
            Add Skill
          </button>
        </div>

        {/* Add Skill Form */}
        {isAddingSkill && (
          <div className="mb-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-gray-900 text-xl">Add New Skill</h4>
              <button
                onClick={() => setIsAddingSkill(false)}
                className="p-2 hover:bg-white rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleAddSkill} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-700 mb-2 text-lg">Skill Name</label>
                  <input
                    type="text"
                    value={newSkill.skillName}
                    onChange={(e) => setNewSkill({ ...newSkill, skillName: e.target.value })}
                    placeholder="e.g., Python Programming"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-lg">Category</label>
                  <select
                    value={newSkill.category}
                    onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-3 text-lg">Proficiency Level</label>
                <div className="grid grid-cols-4 gap-3">
                  {(['beginner', 'intermediate', 'advanced', 'expert'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setNewSkill({ ...newSkill, proficiencyLevel: level })}
                      className={`px-4 py-3 rounded-xl capitalize transition-all transform text-lg ${
                        newSkill.proficiencyLevel === level
                          ? 'bg-emerald-600 text-white shadow-lg scale-105'
                          : 'bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:scale-105'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-lg">Description</label>
                <textarea
                  value={newSkill.description}
                  onChange={(e) => setNewSkill({ ...newSkill, description: e.target.value })}
                  placeholder="Describe what you can teach..."
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none text-lg"
                  required
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsAddingSkill(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-white transition-colors text-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors text-lg"
                >
                  Add Skill
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Skills List */}
        {mySkills.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
            <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-10 h-10 text-emerald-600" />
            </div>
            <p className="text-gray-700 mb-2 text-xl">No skills added yet</p>
            <p className="text-gray-500 text-lg">Add your first skill to start tutoring!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {mySkills.map((skill) => (
              <div
                key={skill.id}
                className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-100 hover:shadow-lg transition-all hover:scale-105"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-2 text-xl">{skill.skillName}</h4>
                    <p className="text-gray-600 text-lg">{skill.description}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteSkill(skill.id, skill.skillName)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3 flex-wrap mt-4">
                  <span className="px-4 py-1.5 bg-white text-gray-700 rounded-full border border-emerald-200">
                    {skill.category}
                  </span>
                  <span className="px-4 py-1.5 bg-emerald-600 text-white rounded-full capitalize">
                    {skill.proficiencyLevel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Card */}
      <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 rounded-2xl p-8 shadow-xl text-white">
        <h3 className="text-white mb-6 text-2xl">Your Impact</h3>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
            <p className="text-white mb-2 text-4xl">12</p>
            <p className="text-white/90 text-lg">Sessions Completed</p>
          </div>
          <div className="text-center p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
            <div className="flex items-center justify-center gap-1 mb-2">
              <p className="text-white text-4xl">4.9</p>
              <Star className="w-8 h-8 text-yellow-300 fill-yellow-300" />
            </div>
            <p className="text-white/90 text-lg">Average Rating</p>
          </div>
          <div className="text-center p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
            <p className="text-white mb-2 text-4xl">18</p>
            <p className="text-white/90 text-lg">Hours Tutored</p>
          </div>
        </div>
      </div>
    </div>
  );
}