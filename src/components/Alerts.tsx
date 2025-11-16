import { useState, useEffect } from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, Volume2, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion, AnimatePresence } from 'motion/react';

export default function Alerts() {
  const [showNotification, setShowNotification] = useState(true);
  const [activeAlerts, setActiveAlerts] = useState(3);

  const criticalAlerts = [
    {
      id: 1,
      title: 'Critical Banking Phishing Campaign',
      description: 'Widespread phishing campaign targeting FNB, Standard Bank, and ABSA customers. Emails claim urgent account verification needed.',
      timestamp: '15 minutes ago',
      severity: 'critical',
      location: 'Nationwide',
      affectedUsers: '2,500+',
      icon: AlertTriangle,
    },
    {
      id: 2,
      title: 'Investment Scam Alert',
      description: 'Fraudulent investment scheme promising 300% returns in 30 days. Multiple victims reported in Western Cape.',
      timestamp: '2 hours ago',
      severity: 'high',
      location: 'Western Cape',
      affectedUsers: '150+',
      icon: AlertTriangle,
    },
  ];

  const recentAlerts = [
    {
      id: 3,
      title: 'Fake SARS Email Campaign',
      description: 'Phishing emails impersonating SARS claiming tax refunds. Contains malicious links.',
      timestamp: '4 hours ago',
      severity: 'high',
      location: 'Gauteng',
      category: 'Phishing',
    },
    {
      id: 4,
      title: 'Social Media Account Takeovers',
      description: 'Increased reports of Instagram and Facebook account compromises via fake login pages.',
      timestamp: '6 hours ago',
      severity: 'medium',
      location: 'KwaZulu-Natal',
      category: 'Social Engineering',
    },
    {
      id: 5,
      title: 'Mobile Banking Trojan',
      description: 'Fake banking apps discovered on third-party app stores targeting South African banks.',
      timestamp: '8 hours ago',
      severity: 'high',
      location: 'Nationwide',
      category: 'Malware',
    },
    {
      id: 6,
      title: 'Romance Scam Warning',
      description: 'Dating app scammers targeting victims for financial fraud. Be cautious of too-good-to-be-true relationships.',
      timestamp: '12 hours ago',
      severity: 'medium',
      location: 'Gauteng',
      category: 'Scam',
    },
    {
      id: 7,
      title: 'SIM Swap Attack Alert',
      description: 'Multiple SIM swap incidents reported. Contact your service provider to add extra security.',
      timestamp: '1 day ago',
      severity: 'high',
      location: 'Eastern Cape',
      category: 'Identity Theft',
    },
  ];

  const tips = [
    {
      id: 1,
      title: 'Verify Before You Click',
      description: 'Always verify email sender addresses before clicking links. Hover over links to see the actual URL.',
      icon: Info,
      category: 'Email Safety',
    },
    {
      id: 2,
      title: 'Enable Two-Factor Authentication',
      description: 'Add an extra layer of security to your accounts. Use authenticator apps instead of SMS when possible.',
      icon: CheckCircle,
      category: 'Account Security',
    },
    {
      id: 3,
      title: 'Strong Passwords Matter',
      description: 'Use unique passwords for each account. Consider using a password manager to keep track.',
      icon: CheckCircle,
      category: 'Password Safety',
    },
    {
      id: 4,
      title: 'Be Skeptical of Urgency',
      description: 'Scammers create urgency to make you act without thinking. Take time to verify suspicious requests.',
      icon: Info,
      category: 'Scam Awareness',
    },
  ];

  const audioAlerts = [
    {
      id: 1,
      title: 'Phishing Awareness Alert',
      duration: '0:45',
      description: 'Learn to identify phishing emails in 45 seconds',
    },
    {
      id: 2,
      title: 'Banking Security Tips',
      duration: '1:20',
      description: 'Essential tips for protecting your banking information',
    },
    {
      id: 3,
      title: 'Social Media Safety',
      duration: '1:00',
      description: 'How to secure your social media accounts',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Pop-up Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 right-4 z-50 max-w-md"
          >
            <Card className="border-red-500 border-2 shadow-2xl">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-red-900 mb-1">New Critical Alert</h4>
                    <p className="text-sm text-slate-600">
                      Banking phishing campaign detected. Stay vigilant and verify all banking communications.
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-shrink-0"
                    onClick={() => setShowNotification(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-2">Alerts & Notifications</h1>
            <p className="text-slate-600">
              Stay informed about the latest cybersecurity threats and safety tips
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <Badge variant="destructive" className="rounded-full">
              {activeAlerts}
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Critical Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h2 className="mb-4">Critical Alerts</h2>
        <div className="space-y-4">
          {criticalAlerts.map((alert, index) => {
            const Icon = alert.icon;
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-red-500 bg-red-50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-red-600 p-3 rounded-lg flex-shrink-0">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-red-900">{alert.title}</h3>
                            <Badge variant="destructive">{alert.severity}</Badge>
                          </div>
                          <span className="text-xs text-slate-500 whitespace-nowrap ml-2">
                            {alert.timestamp}
                          </span>
                        </div>
                        <p className="text-slate-700 mb-3">{alert.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="gap-1">
                            📍 {alert.location}
                          </Badge>
                          <Badge variant="outline" className="gap-1">
                            👥 {alert.affectedUsers} affected
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Tabs for different alert types */}
      <Tabs defaultValue="recent" className="mb-8">
        <TabsList className="mb-6">
          <TabsTrigger value="recent">Recent Alerts</TabsTrigger>
          <TabsTrigger value="tips">Safety Tips</TabsTrigger>
          <TabsTrigger value="audio">Audio Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="recent">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-lg transition-all h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge
                        variant="outline"
                        className={
                          alert.severity === 'high'
                            ? 'border-orange-500 text-orange-700'
                            : 'border-yellow-500 text-yellow-700'
                        }
                      >
                        {alert.severity}
                      </Badge>
                      <span className="text-xs text-slate-500">{alert.timestamp}</span>
                    </div>
                    <CardTitle>{alert.title}</CardTitle>
                    <CardDescription>{alert.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{alert.category}</Badge>
                      <Badge variant="outline">📍 {alert.location}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tips">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-all h-full bg-gradient-to-br from-blue-50 to-white">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <Badge variant="secondary" className="mb-3">
                            {tip.category}
                          </Badge>
                          <h3 className="mb-2">{tip.title}</h3>
                          <p className="text-sm text-slate-600">{tip.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="audio">
          <Card>
            <CardHeader>
              <CardTitle>Audio Safety Alerts</CardTitle>
              <CardDescription>
                Short audio clips covering essential cybersecurity awareness topics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {audioAlerts.map((audio, index) => (
                  <motion.div
                    key={audio.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <Volume2 className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="mb-1">{audio.title}</h4>
                          <p className="text-sm text-slate-600">{audio.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge variant="outline">{audio.duration}</Badge>
                        <Button size="sm" className="gap-2">
                          <Volume2 className="h-4 w-4" />
                          Play
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Subscribe Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex-1">
                <h2 className="text-white mb-2">Get Real-Time Alerts</h2>
                <p className="text-blue-100">
                  Subscribe to receive instant notifications about critical cybersecurity threats in your area
                </p>
              </div>
              <Button size="lg" variant="secondary">
                <Bell className="h-4 w-4 mr-2" />
                Enable Notifications
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
