'use client'

import { useState } from 'react'
import { TrendingUp, FileText, FileCheck, Briefcase, Target, Clock, Award, CheckCircle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const activityData = [
  { week: 'Week 1', applications: 4 },
  { week: 'Week 2', applications: 7 },
  { week: 'Week 3', applications: 5 },
  { week: 'Week 4', applications: 12 },
  { week: 'Week 5', applications: 9 },
  { week: 'Week 6', applications: 15 },
]

const recommendedActions = [
  {
    id: 1,
    title: 'Complete Your Profile',
    description: 'Add your work experience and skills',
    priority: 'high',
    icon: Target,
  },
  {
    id: 2,
    title: 'Create STAR Stories',
    description: 'Document 3 more achievements',
    priority: 'medium',
    icon: Award,
  },
  {
    id: 3,
    title: 'Tailor Your Resume',
    description: 'Customize for Software Engineer roles',
    priority: 'medium',
    icon: FileText,
  },
  {
    id: 4,
    title: 'Follow Up',
    description: '5 applications need follow-up',
    priority: 'high',
    icon: Clock,
  },
]

export default function Dashboard() {
  const [userName] = useState('Sarah')
  const [metrics] = useState({
    profileCompletion: 78,
    starStories: 12,
    resumesGenerated: 5,
    applicationsTracked: 28,
  })

  return (
    <div className="min-h-screen bg-aero-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Welcome back, {userName}!
          </h1>
          <p className="text-gray-400 text-lg">Here's your career journey overview</p>
        </div>

        {/* Main Glass Panel */}
        <div className="glass-panel p-6 md:p-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Profile Completion Card */}
            <div className="neumorphic-card p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full"></div>
              <div className="flex items-center justify-between mb-4">
                <Target className="w-8 h-8 text-blue-400" />
                <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {metrics.profileCompletion}%
                </span>
              </div>
              <h3 className="text-gray-400 text-sm mb-1">Profile Completion</h3>
              <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${metrics.profileCompletion}%` }}
                ></div>
              </div>
            </div>

            {/* STAR Stories Card */}
            <div className="neumorphic-card p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-transparent rounded-bl-full"></div>
              <div className="flex items-center justify-between mb-4">
                <Award className="w-8 h-8 text-purple-400" />
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {metrics.starStories}
                </span>
              </div>
              <h3 className="text-gray-400 text-sm">STAR Stories Created</h3>
            </div>

            {/* Resumes Generated Card */}
            <div className="neumorphic-card p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-500/20 to-transparent rounded-bl-full"></div>
              <div className="flex items-center justify-between mb-4">
                <FileCheck className="w-8 h-8 text-green-400" />
                <span className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {metrics.resumesGenerated}
                </span>
              </div>
              <h3 className="text-gray-400 text-sm">Resumes Generated</h3>
            </div>

            {/* Applications Tracked Card */}
            <div className="neumorphic-card p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-500/20 to-transparent rounded-bl-full"></div>
              <div className="flex items-center justify-between mb-4">
                <Briefcase className="w-8 h-8 text-orange-400" />
                <span className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  {metrics.applicationsTracked}
                </span>
              </div>
              <h3 className="text-gray-400 text-sm">Applications Tracked</h3>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* My Progress Section */}
            <div className="lg:col-span-2 neumorphic-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">My Progress</h2>
              </div>

              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-2">Applications per Week</p>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={activityData}>
                  <defs>
                    <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="week"
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fill: 'rgba(255,255,255,0.7)' }}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.5)"
                    tick={{ fill: 'rgba(255,255,255,0.7)' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(20, 20, 20, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: 'white'
                    }}
                  />
                  <Bar
                    dataKey="applications"
                    fill="url(#colorApplications)"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-400">52</p>
                  <p className="text-xs text-gray-400 mt-1">Total Applications</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-400">8</p>
                  <p className="text-xs text-gray-400 mt-1">Interviews</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-400">3</p>
                  <p className="text-xs text-gray-400 mt-1">Offers</p>
                </div>
              </div>
            </div>

            {/* Recommended Actions Section */}
            <div className="neumorphic-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Recommended Actions</h2>
              </div>

              <div className="space-y-4">
                {recommendedActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <div
                      key={action.id}
                      className="p-4 rounded-lg bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-gray-600/50 transition-all cursor-pointer group"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          action.priority === 'high'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                              {action.title}
                            </h3>
                            {action.priority === 'high' && (
                              <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded-full">
                                High
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-400">{action.description}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <button className="w-full mt-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105">
                View All Actions
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>Keep up the great work! Your next opportunity is just around the corner. 🚀</p>
        </div>
      </div>
    </div>
  )
}
