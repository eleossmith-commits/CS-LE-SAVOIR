import { BookOpen, Calendar, FileText, TrendingUp, Clock, Trophy, Zap, Target, Star, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts';

export function StudentDashboard() {
  const stats = [
    { label: 'Moyenne Générale', value: '14.5/20', icon: TrendingUp, color: 'from-blue-500 to-cyan-500', percent: 73 },
    { label: 'Devoirs à rendre', value: '3', icon: FileText, color: 'from-orange-500 to-red-500', percent: 85 },
    { label: 'Cours cette semaine', value: '28h', icon: Clock, color: 'from-green-500 to-emerald-500', percent: 60 },
    { label: 'Badges obtenus', value: '12', icon: Trophy, color: 'from-purple-500 to-pink-500', percent: 90 },
  ];

  const recentGrades = [
    { subject: 'Mathématiques', grade: 16, max: 20, date: '18 Avr', teacher: 'M. Dubois', color: 'from-blue-500 to-cyan-500' },
    { subject: 'Français', grade: 14, max: 20, date: '17 Avr', teacher: 'Mme Lefebvre', color: 'from-green-500 to-emerald-500' },
    { subject: 'Histoire', grade: 15, max: 20, date: '15 Avr', teacher: 'M. Martin', color: 'from-purple-500 to-pink-500' },
    { subject: 'Anglais', grade: 13, max: 20, date: '14 Avr', teacher: 'Mme Smith', color: 'from-orange-500 to-red-500' },
  ];

  const progressData = [
    { name: 'Sep', moyenne: 12.5 },
    { name: 'Oct', moyenne: 13.2 },
    { name: 'Nov', moyenne: 13.8 },
    { name: 'Dec', moyenne: 14.1 },
    { name: 'Jan', moyenne: 14.3 },
    { name: 'Fev', moyenne: 14.5 },
  ];

  const subjectPerformance = [
    { subject: 'Math', value: 80, fill: '#3b82f6' },
    { subject: 'Fr', value: 70, fill: '#10b981' },
    { subject: 'Hist', value: 75, fill: '#8b5cf6' },
    { subject: 'Ang', value: 65, fill: '#f59e0b' },
  ];

  const upcomingHomework = [
    { subject: 'Mathématiques', title: 'Exercices chapitre 5', due: '23 Avr', priority: 'high', progress: 30 },
    { subject: 'Français', title: 'Dissertation sur Molière', due: '25 Avr', priority: 'medium', progress: 60 },
    { subject: 'Physique', title: 'TP à compléter', due: '28 Avr', priority: 'low', progress: 80 },
  ];

  const achievements = [
    { icon: Star, label: 'Excellent travail', color: 'from-yellow-500 to-orange-500' },
    { icon: Award, label: 'Assidu', color: 'from-blue-500 to-purple-500' },
    { icon: Target, label: 'Objectifs atteints', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header with floating particles */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 shadow-2xl">
        <motion.div
          className="absolute top-0 left-0 w-full h-full opacity-30"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl text-white mb-2 flex items-center gap-3">
              Bonjour Marie !
              <motion.span
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                👋
              </motion.span>
            </h1>
            <p className="text-xl text-white/90 mb-6">Continue ton excellent parcours ! 🚀</p>
          </motion.div>

          <div className="flex gap-3 flex-wrap">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={index}
                  className={`flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon className="w-5 h-5 text-white" />
                  <span className="text-white text-sm">{achievement.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="relative group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Animated background gradient */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className={`bg-gradient-to-br ${stat.color} p-4 rounded-xl shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="relative w-16 h-16">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                        className="text-gray-200"
                      />
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="url(#gradient)"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: "0 175.93" }}
                        animate={{ strokeDasharray: `${(stat.percent / 100) * 175.93} 175.93` }}
                        transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-700">{stat.percent}%</span>
                    </div>
                  </div>
                </div>
                <motion.p
                  className="text-4xl bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Progress Chart */}
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 border border-blue-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Ta Progression
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="colorMoyenne" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[12, 16]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Area
                type="monotone"
                dataKey="moyenne"
                stroke="url(#gradientStroke)"
                strokeWidth={3}
                fill="url(#colorMoyenne)"
              />
              <defs>
                <linearGradient id="gradientStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Radial Performance Chart */}
        <motion.div
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 border border-purple-100"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Performance
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="20%"
              outerRadius="100%"
              data={subjectPerformance}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar
                minAngle={15}
                background
                clockWise
                dataKey="value"
                cornerRadius={10}
              />
              <Legend
                iconSize={10}
                layout="vertical"
                verticalAlign="middle"
                align="right"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Grades & Homework */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl text-gray-900">Notes Récentes</h2>
          </div>
          <div className="space-y-3">
            {recentGrades.map((grade, index) => {
              const percentage = (grade.grade / grade.max) * 100;
              return (
                <motion.div
                  key={index}
                  className="relative p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-lg transition-all overflow-hidden group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b ${grade.color} rounded-l-xl`} />
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-lg text-gray-900">{grade.subject}</p>
                      <p className="text-sm text-gray-600">{grade.teacher}</p>
                    </div>
                    <div className="text-right">
                      <motion.p
                        className={`text-3xl bg-gradient-to-r ${grade.color} bg-clip-text text-transparent`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                      >
                        {grade.grade}/{grade.max}
                      </motion.p>
                      <p className="text-xs text-gray-500">{grade.date}</p>
                    </div>
                  </div>
                  <div className="relative w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${grade.color} rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: 0.9 + index * 0.1, duration: 0.8, ease: "easeOut" }}
                    />
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      animate={{ x: "200%" }}
                      transition={{ delay: 1 + index * 0.1, duration: 1, ease: "easeInOut" }}
                      style={{ opacity: 0.5 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Homework */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl text-gray-900">Devoirs à Rendre</h2>
          </div>
          <div className="space-y-4">
            {upcomingHomework.map((homework, index) => {
              const priorityConfig = {
                high: { gradient: 'from-red-500 to-pink-500', bg: 'from-red-50 to-pink-50' },
                medium: { gradient: 'from-orange-500 to-yellow-500', bg: 'from-orange-50 to-yellow-50' },
                low: { gradient: 'from-green-500 to-emerald-500', bg: 'from-green-50 to-emerald-50' },
              };
              const config = priorityConfig[homework.priority as keyof typeof priorityConfig];
              return (
                <motion.div
                  key={index}
                  className={`p-4 bg-gradient-to-br ${config.bg} border border-gray-200 rounded-xl hover:shadow-lg transition-all`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-gray-900 mb-1">{homework.title}</p>
                      <p className="text-sm text-gray-600">{homework.subject}</p>
                    </div>
                    <motion.span
                      className={`text-xs bg-gradient-to-r ${config.gradient} text-white px-3 py-1 rounded-full shadow`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {homework.due}
                    </motion.span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Progression</span>
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 + index * 0.1 }}
                      >
                        {homework.progress}%
                      </motion.span>
                    </div>
                    <div className="relative w-full bg-white rounded-full h-2.5 overflow-hidden shadow-inner">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${config.gradient} rounded-full relative overflow-hidden`}
                        initial={{ width: 0 }}
                        animate={{ width: `${homework.progress}%` }}
                        transition={{ delay: 1.1 + index * 0.1, duration: 1, ease: "easeOut" }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-white opacity-30"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
