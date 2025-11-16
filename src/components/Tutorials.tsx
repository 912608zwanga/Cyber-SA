import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Lock, Play, Clock, Award, ChevronRight, TrendingUp, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';

export default function Tutorials() {
  const [selectedTutorial, setSelectedTutorial] = useState<number | null>(null);

  const tutorials = [
    {
      id: 1,
      title: 'Phishing Awareness',
      description: 'Learn to identify and avoid phishing attacks',
      duration: '15 min',
      level: 'Beginner',
      progress: 100,
      completed: true,
      modules: 5,
      icon: '🎣',
      color: 'bg-blue-500',
    },
    {
      id: 2,
      title: 'Password Safety',
      description: 'Create and manage strong, secure passwords',
      duration: '12 min',
      level: 'Beginner',
      progress: 60,
      completed: false,
      modules: 4,
      icon: '🔐',
      color: 'bg-green-500',
    },
    {
      id: 3,
      title: 'Safe Browsing',
      description: 'Navigate the internet securely and safely',
      duration: '18 min',
      level: 'Beginner',
      progress: 30,
      completed: false,
      modules: 6,
      icon: '🌐',
      color: 'bg-purple-500',
    },
    {
      id: 4,
      title: 'Social Engineering',
      description: 'Recognize manipulation tactics used by attackers',
      duration: '20 min',
      level: 'Intermediate',
      progress: 0,
      completed: false,
      modules: 7,
      icon: '🎭',
      color: 'bg-orange-500',
    },
    {
      id: 5,
      title: 'Mobile Security',
      description: 'Secure your smartphone and mobile apps',
      duration: '14 min',
      level: 'Beginner',
      progress: 0,
      completed: false,
      modules: 5,
      icon: '📱',
      color: 'bg-red-500',
    },
    {
      id: 6,
      title: 'Data Privacy',
      description: 'Protect your personal information online',
      duration: '16 min',
      level: 'Intermediate',
      progress: 0,
      completed: false,
      modules: 6,
      icon: '🛡️',
      color: 'bg-indigo-500',
    },
    {
      id: 7,
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your accounts',
      duration: '10 min',
      level: 'Beginner',
      progress: 0,
      completed: false,
      modules: 3,
      icon: '🔑',
      color: 'bg-teal-500',
    },
    {
      id: 8,
      title: 'Ransomware Protection',
      description: 'Understand and protect against ransomware',
      duration: '22 min',
      level: 'Advanced',
      progress: 0,
      completed: false,
      modules: 8,
      icon: '⚠️',
      color: 'bg-pink-500',
    },
  ];

  const learningPath = [
    { step: 1, title: 'Introduction to Cybersecurity', completed: true },
    { step: 2, title: 'Understanding Threats', completed: true },
    { step: 3, title: 'Common Attack Vectors', completed: false },
    { step: 4, title: 'Defense Strategies', completed: false },
    { step: 5, title: 'Advanced Protection', completed: false },
  ];

  const overallProgress = Math.round(
    tutorials.reduce((sum, t) => sum + t.progress, 0) / tutorials.length
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="mb-2">Interactive Tutorials</h1>
        <p className="text-slate-600">
          Build your cybersecurity knowledge through engaging, step-by-step lessons
        </p>
      </motion.div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="h-8 w-8" />
                  <div>
                    <h2 className="text-white">Your Learning Progress</h2>
                    <p className="text-blue-100 text-sm">Keep up the great work!</p>
                  </div>
                </div>
                <Progress value={overallProgress} className="h-3 bg-white/20" />
                <p className="text-sm text-blue-100 mt-2">{overallProgress}% Complete</p>
              </div>
              <div className="flex gap-8">
                <div className="text-center">
                  <div className="text-3xl mb-1">
                    {tutorials.filter(t => t.completed).length}
                  </div>
                  <p className="text-sm text-blue-100">Completed</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">
                    {tutorials.filter(t => t.progress > 0 && !t.completed).length}
                  </div>
                  <p className="text-sm text-blue-100">In Progress</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">{tutorials.length}</div>
                  <p className="text-sm text-blue-100">Total</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Progress Tracking Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <Card className="bg-gradient-to-r from-green-600 to-teal-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="h-8 w-8 text-blue-900 drop-shadow-lg" />
                  <div>
                    <h2 className="text-blue-900 font-bold text-xl drop-shadow-lg">Track Your Progress</h2>
                    <p className="text-blue-900 text-sm drop-shadow-lg">See your learning journey and achievements</p>
                  </div>
                </div>
                <p className="text-blue-900 mb-4 drop-shadow-lg">
                  Monitor your tutorial completion, learning streaks, and earned achievements.
                </p>
                <Button variant="secondary" className="bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800 shadow-lg" asChild>
                  <Link to="/app/progress" className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-white" />
                    View Progress
                  </Link>
                </Button>
              </div>
              <div className="text-center hidden md:block">
                <div className="text-4xl mb-1">95%</div>
                <p className="text-sm text-green-100">Overall Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quiz Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <svg className="h-8 w-8 text-blue-900 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <div>
                    <h2 className="text-blue-900 font-bold text-xl drop-shadow-lg">Test Your Knowledge</h2>
                    <p className="text-blue-900 text-sm drop-shadow-lg">Take our cybersecurity quiz to assess your understanding</p>
                  </div>
                </div>
                <p className="text-blue-900 mb-4 drop-shadow-lg">
                  Challenge yourself with questions covering all the topics you've learned.
                </p>
                <Button variant="secondary" className="bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:from-blue-600 hover:to-blue-800 shadow-lg" asChild>
                  <Link to="/app/quiz" className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                    </svg>
                    Start Quiz
                  </Link>
                </Button>
              </div>
              <div className="text-center hidden md:block">
                <div className="text-4xl mb-1">5</div>
                <p className="text-sm text-purple-100">Questions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Tutorials</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="path">Learning Path</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial, index) => (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-all cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`${tutorial.color} p-3 rounded-lg text-2xl group-hover:scale-110 transition-transform`}>
                        {tutorial.icon}
                      </div>
                      {tutorial.completed && (
                        <Badge variant="secondary" className="gap-1 bg-green-100 text-green-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Done
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="group-hover:text-blue-600 transition-colors">
                      {tutorial.title}
                    </CardTitle>
                    <CardDescription>{tutorial.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="gap-1">
                          <Clock className="h-3 w-3" />
                          {tutorial.duration}
                        </Badge>
                        <Badge variant="outline">{tutorial.level}</Badge>
                        <Badge variant="outline">{tutorial.modules} modules</Badge>
                      </div>

                      {tutorial.progress > 0 && (
                        <div>
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-slate-600">Progress</span>
                            <span className="text-slate-900">{tutorial.progress}%</span>
                          </div>
                          <Progress value={tutorial.progress} className="h-2" />
                        </div>
                      )}

                      <Button 
                        className="w-full gap-2"
                        variant={tutorial.completed ? 'outline' : 'default'}
                      >
                        <Play className="h-4 w-4" />
                        {tutorial.completed ? 'Review' : tutorial.progress > 0 ? 'Continue' : 'Start'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.filter(t => t.progress > 0 && !t.completed).map((tutorial, index) => (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-all cursor-pointer">
                  <CardHeader>
                    <div className={`${tutorial.color} p-3 rounded-lg text-2xl inline-flex mb-3`}>
                      {tutorial.icon}
                    </div>
                    <CardTitle>{tutorial.title}</CardTitle>
                    <CardDescription>{tutorial.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-slate-600">Progress</span>
                          <span className="text-slate-900">{tutorial.progress}%</span>
                        </div>
                        <Progress value={tutorial.progress} className="h-2" />
                      </div>
                      <Button className="w-full gap-2">
                        <Play className="h-4 w-4" />
                        Continue Learning
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.filter(t => t.completed).map((tutorial, index) => (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-all cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`${tutorial.color} p-3 rounded-lg text-2xl`}>
                        {tutorial.icon}
                      </div>
                      <Badge variant="secondary" className="gap-1 bg-green-100 text-green-700">
                        <CheckCircle2 className="h-3 w-3" />
                        Done
                      </Badge>
                    </div>
                    <CardTitle>{tutorial.title}</CardTitle>
                    <CardDescription>{tutorial.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full gap-2">
                      <Play className="h-4 w-4" />
                      Review Tutorial
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="path">
          <Card>
            <CardHeader>
              <CardTitle>Your Learning Path</CardTitle>
              <CardDescription>
                Follow this structured path to build comprehensive cybersecurity knowledge
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {learningPath.map((item, index) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      item.completed ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.completed ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className={item.completed ? 'text-slate-500' : ''}>
                        Step {item.step}: {item.title}
                      </h3>
                    </div>
                    <Button variant={item.completed ? 'outline' : 'default'} size="sm" className="gap-2">
                      {item.completed ? 'Review' : 'Start'}
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
