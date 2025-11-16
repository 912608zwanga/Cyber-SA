import { Link } from 'react-router-dom';
import { Shield, BookOpen, Map, AlertTriangle, TrendingUp, Users, Target, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

export default function Home() {
  const stats = [
    { label: 'Active Users', value: '12,458', icon: Users, change: '+12%', color: 'text-blue-600' },
    { label: 'Tutorials Completed', value: '8,234', icon: Award, change: '+23%', color: 'text-green-600' },
    { label: 'Threats Detected', value: '1,845', icon: AlertTriangle, change: '+8%', color: 'text-red-600' },
    { label: 'Incidents Reported', value: '342', icon: Target, change: '+15%', color: 'text-orange-600' },
  ];

  const quickActions = [
    {
      title: 'Start Learning',
      description: 'Interactive cybersecurity tutorials',
      icon: BookOpen,
      path: '/tutorials',
      color: 'bg-blue-600',
    },
    {
      title: 'Check Threats',
      description: 'View live threat map and data',
      icon: Map,
      path: '/threat-map',
      color: 'bg-purple-600',
    },
    {
      title: 'Report Incident',
      description: 'Submit a cybersecurity incident',
      icon: AlertTriangle,
      path: '/resources',
      color: 'bg-red-600',
    },
  ];

  const recentAlerts = [
    { title: 'New Phishing Campaign Detected', severity: 'high', time: '2 hours ago' },
    { title: 'Banking Scam Alert - Johannesburg', severity: 'critical', time: '4 hours ago' },
    { title: 'Social Media Account Compromise', severity: 'medium', time: '1 day ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 mb-8 text-white shadow-xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-12 w-12" />
          <Badge variant="secondary" className="bg-white/20 text-white border-0">
            Protecting South Africa
          </Badge>
        </div>
        <h1 className="mb-4">Welcome to CyberSafe SA</h1>
        <p className="text-xl text-blue-100 mb-6 max-w-3xl">
          Your comprehensive platform for cybersecurity awareness, education, and protection. 
          Learn, stay informed, and protect yourself from digital threats.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" variant="secondary" asChild>
            <Link to="/tutorials">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20" asChild>
            <Link to="/threat-map">View Threat Map</Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                    <Badge variant="secondary" className="gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {stat.change}
                    </Badge>
                  </div>
                  <div className="text-3xl mb-1">{stat.value}</div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <h2 className="mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link to={action.path}>
                    <Card className="hover:shadow-lg transition-all cursor-pointer group h-full">
                      <CardContent className="p-6">
                        <div className={`${action.color} p-3 rounded-lg inline-flex mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="mb-2">{action.title}</h3>
                        <p className="text-sm text-slate-500">{action.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Recent Alerts */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2>Recent Alerts</h2>
            <Link to="/alerts">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                {recentAlerts.map((alert, index) => (
                  <div key={index} className="flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                    <AlertTriangle className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                      alert.severity === 'critical' ? 'text-red-600' :
                      alert.severity === 'high' ? 'text-orange-600' :
                      'text-yellow-600'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm mb-1 line-clamp-2">{alert.title}</p>
                      <p className="text-xs text-slate-500">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Educational Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Cybersecurity Tip of the Day</CardTitle>
                <CardDescription>Stay informed, stay safe</CardDescription>
              </div>
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 mb-4">
              Always verify the sender before clicking on email links. Phishing attacks often impersonate 
              trusted organizations. Look for spelling errors, suspicious URLs, and urgent language 
              designed to make you act quickly without thinking.
            </p>
            <Link to="/tutorials">
              <Button variant="outline">Learn More About Phishing</Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
