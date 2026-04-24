import { Users, TrendingUp, AlertCircle, CheckCircle, Calendar, Bell, MessageSquare, Award, Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line } from 'recharts';

export function ParentDashboard() {
  const children = [
    { name: 'Emma Dupont', class: '3ème A', average: '15.2/20', status: 'good', avatar: '👧', color: 'from-pink-500 to-rose-500', progress: 85 },
    { name: 'Lucas Dupont', class: 'CM2 B', average: '12.8/20', status: 'warning', avatar: '👦', color: 'from-blue-500 to-cyan-500', progress: 64 },
  ];

  const emmaData = [
    { subject: 'Math', note: 16 },
    { subject: 'Français', note: 15 },
    { subject: 'Histoire', note: 17 },
    { subject: 'Anglais', note: 14 },
    { subject: 'SVT', note: 16 },
    { subject: 'Sport', note: 15 },
  ];

  const lucasData = [
    { subject: 'Math', note: 12 },
    { subject: 'Français', note: 13 },
    { subject: 'Histoire', note: 14 },
    { subject: 'Anglais', note: 11 },
    { subject: 'SVT', note: 13 },
    { subject: 'Sport', note: 15 },
  ];

  const evolutionEmma = [
    { mois: 'Jan', moyenne: 14.5 },
    { mois: 'Fev', moyenne: 14.8 },
    { mois: 'Mar', moyenne: 15.0 },
    { mois: 'Avr', moyenne: 15.2 },
  ];

  const evolutionLucas = [
    { mois: 'Jan', moyenne: 12.2 },
    { mois: 'Fev', moyenne: 12.5 },
    { mois: 'Mar', moyenne: 12.6 },
    { mois: 'Avr', moyenne: 12.8 },
  ];

  const notifications = [
    {
      type: 'success',
      child: 'Emma Dupont',
      message: 'Nouvelle note en Mathématiques : 17/20',
      date: '20 Avr 2026',
      icon: Award,
    },
    {
      type: 'warning',
      child: 'Lucas Dupont',
      message: 'Absence non justifiée le 19 Avr',
      date: '19 Avr 2026',
      icon: AlertCircle,
    },
    {
      type: 'info',
      child: 'Emma Dupont',
      message: 'Réunion parents-professeurs confirmée',
      date: '18 Avr 2026',
      icon: MessageSquare,
    },
  ];

  const upcomingEvents = [
    { event: 'Réunion parents-professeurs', date: '25 Avr', time: '18h00', child: 'Emma', color: 'from-purple-500 to-pink-500' },
    { event: 'Sortie scolaire - Musée', date: '28 Avr', time: '9h00', child: 'Lucas', color: 'from-blue-500 to-cyan-500' },
    { event: 'Remise des bulletins', date: '5 Mai', time: '17h00', child: 'Tous', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 p-8 shadow-2xl">
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
            backgroundSize: '40px 40px',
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
                Espace Parents
                <Heart className="w-12 h-12" />
              </h1>
              <p className="text-xl text-white/90">Suivez la scolarité de vos enfants en temps réel</p>
            </div>
            <motion.div
              className="relative"
              whileHover={{ scale: 1.1 }}
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                rotate: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-50" />
              <div className="relative bg-white/20 backdrop-blur-sm p-4 rounded-full border-2 border-white/30">
                <Bell className="w-8 h-8 text-white" />
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                  3
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Children Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {children.map((child, index) => (
          <motion.div
            key={child.name}
            className="relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden group"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <motion.div
              className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${child.color} opacity-10 rounded-full blur-3xl`}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <motion.div
                    className={`text-5xl bg-gradient-to-br ${child.color} p-4 rounded-2xl shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {child.avatar}
                  </motion.div>
                  <div>
                    <h3 className="text-2xl text-gray-900 mb-1">{child.name}</h3>
                    <p className="text-gray-600">{child.class}</p>
                  </div>
                </div>
                <div className="text-right">
                  <motion.p
                    className={`text-4xl bg-gradient-to-r ${child.color} bg-clip-text text-transparent`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                  >
                    {child.average}
                  </motion.p>
                  <p className="text-sm text-gray-600">Moyenne</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progression annuelle</span>
                  <span>{child.progress}%</span>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${child.color} rounded-full relative`}
                    initial={{ width: 0 }}
                    animate={{ width: `${child.progress}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 1, ease: "easeOut" }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white opacity-30"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                </div>
              </div>

              {/* Status Badge */}
              <motion.div
                className={`flex items-center gap-3 p-4 ${child.status === 'good' ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'} rounded-xl border-2`}
                whileHover={{ scale: 1.02 }}
              >
                {child.status === 'good' ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-green-700 font-medium">Excellent suivi scolaire</p>
                      <p className="text-xs text-green-600">Continue comme ça !</p>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-6 h-6 text-orange-500" />
                    <div>
                      <p className="text-orange-700 font-medium">Nécessite votre attention</p>
                      <p className="text-xs text-orange-600">Suivi recommandé</p>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Performance Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Emma Performance */}
        <motion.div
          className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-lg p-6 border border-pink-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Performance Emma
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={emmaData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" stroke="#6b7280" />
              <PolarRadiusAxis angle={90} domain={[0, 20]} stroke="#6b7280" />
              <Radar
                name="Notes"
                dataKey="note"
                stroke="#ec4899"
                fill="#ec4899"
                fillOpacity={0.6}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
            </RadarChart>
          </ResponsiveContainer>

          {/* Evolution Chart */}
          <div className="mt-6">
            <p className="text-sm text-gray-600 mb-2">Évolution sur 4 mois</p>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={evolutionEmma}>
                <Line
                  type="monotone"
                  dataKey="moyenne"
                  stroke="#ec4899"
                  strokeWidth={3}
                  dot={{ fill: '#ec4899', r: 4 }}
                />
                <XAxis dataKey="mois" hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Lucas Performance */}
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-6 border border-blue-100"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Performance Lucas
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={lucasData}>
              <defs>
                <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.9}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="subject" stroke="#6b7280" />
              <YAxis domain={[0, 20]} stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="note" fill="url(#colorBar)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* Evolution Chart */}
          <div className="mt-6">
            <p className="text-sm text-gray-600 mb-2">Évolution sur 4 mois</p>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={evolutionLucas}>
                <Line
                  type="monotone"
                  dataKey="moyenne"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                />
                <XAxis dataKey="mois" hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Notifications & Events */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl text-gray-900">Notifications Récentes</h2>
          </div>
          <div className="space-y-3">
            {notifications.map((notif, index) => {
              const typeConfig = {
                success: { gradient: 'from-green-500 to-emerald-500', bg: 'from-green-50 to-emerald-50' },
                warning: { gradient: 'from-orange-500 to-red-500', bg: 'from-orange-50 to-red-50' },
                info: { gradient: 'from-blue-500 to-cyan-500', bg: 'from-blue-50 to-cyan-50' },
              };
              const config = typeConfig[notif.type as keyof typeof typeConfig];
              const Icon = notif.icon;
              return (
                <motion.div
                  key={index}
                  className={`p-4 bg-gradient-to-br ${config.bg} border border-gray-200 rounded-xl hover:shadow-lg transition-all`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  <div className="flex items-start gap-3">
                    <motion.div
                      className={`bg-gradient-to-br ${config.gradient} p-2 rounded-lg shadow`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1 flex items-center gap-2">
                        {notif.child}
                        <Sparkles className="w-3 h-3" />
                      </p>
                      <p className="text-gray-900 mb-2">{notif.message}</p>
                      <p className="text-xs text-gray-500">{notif.date}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Events */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl text-gray-900">Événements à Venir</h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                className="relative p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-lg transition-all overflow-hidden"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${event.color}`} />
                <div className="flex items-start justify-between mb-3">
                  <p className="text-gray-900 flex-1">{event.event}</p>
                  <motion.span
                    className={`text-xs bg-gradient-to-r ${event.color} text-white px-3 py-1 rounded-full shadow ml-2`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {event.child}
                  </motion.span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </span>
                  <span>⏰ {event.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
