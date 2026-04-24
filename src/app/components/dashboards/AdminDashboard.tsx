import { Users, GraduationCap, UserCheck, TrendingUp, BarChart3, Calendar, AlertCircle, Activity, Crown, Sparkles, Rocket, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Bar } from 'recharts';

export function AdminDashboard() {
  const stats = [
    { label: 'Total Élèves', value: '487', icon: GraduationCap, color: 'from-blue-500 to-cyan-500', change: '+12', changeType: 'up', progress: 95 },
    { label: 'Professeurs', value: '42', icon: UserCheck, color: 'from-purple-500 to-pink-500', change: '+2', changeType: 'up', progress: 100 },
    { label: 'Classes', value: '24', icon: Users, color: 'from-green-500 to-emerald-500', change: '0', changeType: 'neutral', progress: 100 },
    { label: 'Taux Réussite', value: '92%', icon: TrendingUp, color: 'from-orange-500 to-red-500', change: '+3%', changeType: 'up', progress: 92 },
  ];

  const enrollmentData = [
    { mois: 'Sep', eleves: 465, objectif: 470 },
    { mois: 'Oct', eleves: 470, objectif: 475 },
    { mois: 'Nov', eleves: 473, objectif: 480 },
    { mois: 'Dec', eleves: 475, objectif: 485 },
    { mois: 'Jan', eleves: 480, objectif: 485 },
    { mois: 'Fev', eleves: 482, objectif: 490 },
    { mois: 'Mar', eleves: 485, objectif: 490 },
    { mois: 'Avr', eleves: 487, objectif: 495 },
  ];

  const performanceData = [
    { mois: 'Sep', moyenne: 13.2 },
    { mois: 'Oct', moyenne: 13.5 },
    { mois: 'Nov', moyenne: 13.8 },
    { mois: 'Dec', moyenne: 14.0 },
    { mois: 'Jan', moyenne: 14.2 },
    { mois: 'Fev', moyenne: 14.3 },
    { mois: 'Mar', moyenne: 14.4 },
    { mois: 'Avr', moyenne: 14.5 },
  ];

  const levelDistribution = [
    { name: 'Maternelle', value: 78, color: '#3b82f6', percentage: 16 },
    { name: 'Primaire', value: 156, color: '#8b5cf6', percentage: 32 },
    { name: 'Collège', value: 253, color: '#ec4899', percentage: 52 },
  ];

  const recentActivity = [
    { type: 'success', message: 'Nouvelle inscription validée - Emma Martin (CM1)', time: 'Il y a 1h', icon: Users },
    { type: 'warning', message: 'Absence prolongée signalée - Lucas Petit (3ème B)', time: 'Il y a 2h', icon: AlertCircle },
    { type: 'info', message: 'Nouveau professeur ajouté - M. Rousseau (SVT)', time: 'Il y a 3h', icon: UserCheck },
    { type: 'success', message: 'Bulletin trimestriel publié - Toutes classes', time: 'Il y a 5h', icon: Activity },
  ];

  const classStats = [
    { level: 'Maternelle', students: 78, classes: 3, average: 'N/A', color: 'from-blue-500 to-cyan-500', satisfaction: 95 },
    { level: 'Primaire', students: 156, classes: 6, average: '14.2/20', color: 'from-purple-500 to-pink-500', satisfaction: 88 },
    { level: 'Collège', students: 253, classes: 12, average: '13.5/20', color: 'from-pink-500 to-rose-500', satisfaction: 91 },
  ];

  const upcomingEvents = [
    { title: 'Conseil d\'administration', date: '25 Avr', time: '14h00', attendees: 15, color: 'from-purple-500 to-pink-500' },
    { title: 'Journée portes ouvertes', date: '2 Mai', time: '9h00', attendees: 200, color: 'from-blue-500 to-cyan-500' },
    { title: 'Formation pédagogique', date: '5 Mai', time: '13h30', attendees: 42, color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Spectacular Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-8 shadow-2xl">
        {/* Animated grid background */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '30px 30px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Floating orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 bg-white/10 rounded-full blur-2xl"
            style={{
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        <div className="relative z-10">
          <motion.div
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <h1 className="text-6xl text-white mb-2 flex items-center gap-4">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Crown className="w-14 h-14" />
                </motion.div>
                Administration
              </h1>
              <p className="text-2xl text-white/90 mb-4">Pilotez votre établissement avec excellence</p>
              <div className="flex gap-3">
                <motion.div
                  className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <Rocket className="w-5 h-5 text-white" />
                  <span className="text-white text-sm">Innovation</span>
                </motion.div>
                <motion.div
                  className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <Award className="w-5 h-5 text-white" />
                  <span className="text-white text-sm">Excellence</span>
                </motion.div>
              </div>
            </div>
            <motion.div
              className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-white/30 shadow-2xl"
              whileHover={{ scale: 1.05 }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(255,255,255,0.3)',
                  '0 0 40px rgba(255,255,255,0.5)',
                  '0 0 20px rgba(255,255,255,0.3)',
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              <span className="flex items-center gap-3 text-white text-2xl">
                <Sparkles className="w-8 h-8" />
                <span className="font-bold">Super Admin</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="relative group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-100"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.03 }}
            >
              {/* Animated background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10`}
                animate={{
                  scale: [1, 1.5, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className={`bg-gradient-to-br ${stat.color} p-4 rounded-xl shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <motion.span
                    className={`px-3 py-1 ${stat.changeType === 'up' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} rounded-full text-sm font-medium flex items-center gap-1`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                  >
                    {stat.changeType === 'up' && '↗'}
                    {stat.change}
                  </motion.span>
                </div>
                <motion.p
                  className="text-4xl text-gray-900 mb-1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-gray-600 mb-3">{stat.label}</p>

                {/* Circular progress */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${stat.color} rounded-full relative`}
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.progress}%` }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 1 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-white opacity-40"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>
                  </div>
                  <span className="text-xs text-gray-600">{stat.progress}%</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Enrollment Trend */}
        <motion.div
          className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-6 border border-blue-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Évolution des Inscriptions
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={enrollmentData}>
              <defs>
                <linearGradient id="colorEleves" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mois" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[460, 500]} />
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
                dataKey="eleves"
                stroke="#3b82f6"
                strokeWidth={3}
                fill="url(#colorEleves)"
              />
              <Line
                type="monotone"
                dataKey="objectif"
                stroke="#06b6d4"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Distribution Pie */}
        <motion.div
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 border border-purple-100"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl text-gray-900">Répartition</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={levelDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {levelDistribution.map((entry, index) => (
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
            {levelDistribution.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-white transition-colors"
                initial={{ opacity: 0, x: 10 }}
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
      </div>

      {/* Performance & Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <motion.div
          className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-lg p-6 border border-pink-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Performance Globale
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <defs>
                <linearGradient id="gradientLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mois" stroke="#6b7280" />
              <YAxis domain={[12, 15]} stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Line
                type="monotone"
                dataKey="moyenne"
                stroke="url(#gradientLine)"
                strokeWidth={3}
                dot={{ fill: '#ec4899', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl text-gray-900">Activité Récente</h2>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => {
              const typeConfig = {
                success: { gradient: 'from-green-500 to-emerald-500', bg: 'from-green-50 to-emerald-50' },
                warning: { gradient: 'from-orange-500 to-red-500', bg: 'from-orange-50 to-red-50' },
                info: { gradient: 'from-blue-500 to-cyan-500', bg: 'from-blue-50 to-cyan-50' },
              };
              const config = typeConfig[activity.type as keyof typeof typeConfig];
              const Icon = activity.icon;
              return (
                <motion.div
                  key={index}
                  className={`p-3 bg-gradient-to-br ${config.bg} border border-gray-200 rounded-xl hover:shadow-md transition-all`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  <div className="flex items-start gap-3">
                    <motion.div
                      className={`bg-gradient-to-br ${config.gradient} p-2 rounded-lg shadow`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Level Stats & Events */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Level Stats */}
        {classStats.map((level, index) => (
          <motion.div
            key={level.level}
            className="relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-100 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + index * 0.1 }}
            whileHover={{ y: -8, scale: 1.03 }}
          >
            <motion.div
              className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${level.color} opacity-10 rounded-full blur-3xl`}
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <div className="relative z-10">
              <h3 className={`text-2xl mb-4 bg-gradient-to-r ${level.color} bg-clip-text text-transparent font-bold`}>
                {level.level}
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="text-gray-600 text-sm">Élèves</span>
                  <span className="text-gray-900 font-bold text-lg">{level.students}</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="text-gray-600 text-sm">Classes</span>
                  <span className="text-gray-900 font-bold text-lg">{level.classes}</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="text-gray-600 text-sm">Moyenne</span>
                  <span className={`bg-gradient-to-r ${level.color} bg-clip-text text-transparent font-bold text-lg`}>
                    {level.average}
                  </span>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Satisfaction</span>
                    <span className="text-gray-900 font-medium">{level.satisfaction}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${level.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${level.satisfaction}%` }}
                      transition={{ delay: 1 + index * 0.1, duration: 1 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Events */}
      <motion.div
        className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-2 rounded-lg">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl text-gray-900">Événements à Venir</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={index}
              className="relative p-5 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl hover:shadow-xl transition-all overflow-hidden group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${event.color}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
              />
              <h3 className="text-lg text-gray-900 mb-3 mt-2">{event.title}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  {event.date}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  ⏰ {event.time}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  {event.attendees} participants
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
