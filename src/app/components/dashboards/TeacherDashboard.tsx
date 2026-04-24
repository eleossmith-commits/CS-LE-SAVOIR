import { Users, FileText, CheckSquare, Calendar, BookOpen, Star, Brain, Zap, Award, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export function TeacherDashboard() {
  const stats = [
    { label: 'Classes', value: '4', icon: Users, color: 'from-purple-500 to-pink-500', progress: 100 },
    { label: 'Élèves total', value: '98', icon: Users, color: 'from-blue-500 to-cyan-500', progress: 98 },
    { label: 'Devoirs à corriger', value: '23', icon: FileText, color: 'from-orange-500 to-red-500', progress: 45 },
    { label: 'Cours semaine', value: '18h', icon: Calendar, color: 'from-green-500 to-emerald-500', progress: 72 },
  ];

  const classes = [
    { name: '3ème A', students: 28, subject: 'Mathématiques', average: 13.5, nextCourse: 'Demain 10h', color: 'from-blue-500 to-cyan-500', engagement: 85 },
    { name: '3ème B', students: 25, subject: 'Mathématiques', average: 12.8, nextCourse: 'Demain 14h', color: 'from-green-500 to-emerald-500', engagement: 72 },
    { name: '4ème A', students: 24, subject: 'Mathématiques', average: 14.2, nextCourse: 'Mercredi 9h', color: 'from-purple-500 to-pink-500', engagement: 90 },
    { name: '4ème C', students: 21, subject: 'Mathématiques', average: 13.9, nextCourse: 'Mercredi 15h', color: 'from-orange-500 to-red-500', engagement: 78 },
  ];

  const gradeDistribution = [
    { name: 'Excellent (16-20)', value: 15, color: '#10b981', percentage: 15 },
    { name: 'Bien (12-16)', value: 42, color: '#3b82f6', percentage: 43 },
    { name: 'Passable (8-12)', value: 33, color: '#f59e0b', percentage: 34 },
    { name: 'Insuffisant (0-8)', value: 8, color: '#ef4444', percentage: 8 },
  ];

  const classComparison = [
    { class: '3ème A', moyenne: 13.5, participation: 85, devoirs: 90 },
    { class: '3ème B', moyenne: 12.8, participation: 72, devoirs: 80 },
    { class: '4ème A', moyenne: 14.2, participation: 90, devoirs: 95 },
    { class: '4ème C', moyenne: 13.9, participation: 78, devoirs: 85 },
  ];

  const pendingWork = [
    { task: 'Corriger DS - 3ème A', count: 28, due: '22 Avr', priority: 'high', icon: FileText, progress: 35 },
    { task: 'Préparer cours - Équations', count: 1, due: '23 Avr', priority: 'medium', icon: Brain, progress: 60 },
    { task: 'Saisir notes - 4ème C', count: 21, due: '25 Avr', priority: 'medium', icon: Star, progress: 80 },
    { task: 'Conseil de classe - 3ème B', count: 1, due: '26 Avr', priority: 'low', icon: Users, progress: 20 },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 p-8 shadow-2xl">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.1) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.1) 75%)
            `,
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
          }}
          animate={{
            backgroundPosition: ['0 0, 0 10px, 10px -10px, -10px 0px', '20px 0, 20px 10px, 30px -10px, 10px 0px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <div className="relative z-10">
          <motion.div
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <h1 className="text-5xl text-white mb-2 flex items-center gap-3">
                Espace Professeur
                <motion.span
                  animate={{
                    rotate: [0, 15, -15, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  👨‍🏫
                </motion.span>
              </h1>
              <p className="text-xl text-white/90">Gérez vos classes avec puissance et efficacité</p>
            </div>
            <motion.div
              className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl border-2 border-white/30 shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <span className="flex items-center gap-2 text-white text-lg">
                <Zap className="w-6 h-6" />
                <span className="font-bold">Pro Mode</span>
              </span>
            </motion.div>
          </motion.div>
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
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10`}
                animate={{
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 5,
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
                </div>
                <motion.p
                  className="text-4xl text-gray-900 mb-1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-gray-600 mb-3">{stat.label}</p>

                {/* Mini progress indicator */}
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.progress}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 1 }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Classes Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl text-gray-900">Mes Classes</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {classes.map((cls, index) => {
              const percentage = (cls.average / 20) * 100;
              return (
                <motion.div
                  key={cls.name}
                  className="relative p-5 bg-gradient-to-br from-gray-50 to-white rounded-xl hover:shadow-xl transition-all cursor-pointer overflow-hidden group border border-gray-200"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                >
                  <motion.div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cls.color} opacity-10 rounded-full blur-2xl`}
                    animate={{
                      scale: [1, 1.3, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <motion.div
                          className={`bg-gradient-to-br ${cls.color} p-3 rounded-xl shadow-lg`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Users className="w-6 h-6 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl text-gray-900">{cls.name}</h3>
                          <p className="text-sm text-gray-600">{cls.subject}</p>
                        </div>
                      </div>
                      <motion.span
                        className={`px-4 py-2 bg-gradient-to-r ${cls.color} text-white rounded-full text-sm shadow-lg font-medium`}
                        whileHover={{ scale: 1.1 }}
                      >
                        {cls.students} élèves
                      </motion.span>
                    </div>

                    <div className="space-y-3">
                      {/* Average */}
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Moyenne classe</span>
                          <span className="text-gray-900 font-medium">{cls.average}/20</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${cls.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ delay: 0.6 + index * 0.1, duration: 1 }}
                          />
                        </div>
                      </div>

                      {/* Engagement */}
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Engagement</span>
                          <span className="text-gray-900 font-medium">{cls.engagement}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${cls.color} opacity-70`}
                            initial={{ width: 0 }}
                            animate={{ width: `${cls.engagement}%` }}
                            transition={{ delay: 0.7 + index * 0.1, duration: 1 }}
                          />
                        </div>
                      </div>

                      {/* Next Course */}
                      <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200">
                        <span className="text-xs text-gray-600">Prochain cours</span>
                        <span className="text-xs text-gray-900 font-medium">{cls.nextCourse}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Charts & Analytics */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Grade Distribution */}
        <motion.div
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 border border-purple-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <Star className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl text-gray-900">Distribution Notes</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {gradeDistribution.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-white transition-colors"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="text-gray-900 font-medium">{item.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Class Comparison Radar */}
        <motion.div
          className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-6 border border-blue-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl text-gray-900">Comparaison Classes</h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={classComparison}>
              <defs>
                <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.9}/>
                </linearGradient>
                <linearGradient id="colorPart" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0.9}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="class" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="moyenne" fill="url(#colorAvg)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="participation" fill="url(#colorPart)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Pending Work */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
            <CheckSquare className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl text-gray-900">Tâches en Attente</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {pendingWork.map((work, index) => {
            const priorityConfig = {
              high: { gradient: 'from-red-500 to-pink-500', bg: 'from-red-50 to-pink-50' },
              medium: { gradient: 'from-orange-500 to-yellow-500', bg: 'from-orange-50 to-yellow-50' },
              low: { gradient: 'from-green-500 to-emerald-500', bg: 'from-green-50 to-emerald-50' },
            };
            const config = priorityConfig[work.priority as keyof typeof priorityConfig];
            const Icon = work.icon;
            return (
              <motion.div
                key={index}
                className={`p-4 bg-gradient-to-br ${config.bg} border border-gray-200 rounded-xl hover:shadow-lg transition-all`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <motion.div
                    className={`bg-gradient-to-br ${config.gradient} p-2 rounded-lg shadow`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-gray-900">{work.task}</p>
                    <p className="text-xs text-gray-600">Échéance : {work.due}</p>
                  </div>
                  {work.count > 1 && (
                    <motion.span
                      className={`px-3 py-1 bg-gradient-to-r ${config.gradient} text-white rounded-full text-xs font-medium shadow`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {work.count}
                    </motion.span>
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Progression</span>
                    <span>{work.progress}%</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${config.gradient}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${work.progress}%` }}
                      transition={{ delay: 0.9 + index * 0.1, duration: 1 }}
                    >
                      <motion.div
                        className="h-full bg-white opacity-30"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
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
  );
}
