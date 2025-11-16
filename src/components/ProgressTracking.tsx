import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BookOpen, Clock, Award, Target, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface TutorialProgress {
  id: number;
  title: string;
  category: string;
  progress: number;
  timeSpent: number; // in minutes
  lastAccessed: string;
  modulesCompleted: number;
  totalModules: number;
  estimatedCompletion: string;
}

interface LearningStreak {
  currentStreak: number;
  longestStreak: number;
  lastActive: string;
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  dateEarned?: string;
}

export default function ProgressTracking() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  // Mock data - in a real app, this would come from an API
  const tutorialProgress: TutorialProgress[] = [
    {
      id: 1,
      title: 'Phishing Awareness',
      category: 'Email Security',
      progress: 100,
      timeSpent: 15,
      lastAccessed: '2025-11-15',
      modulesCompleted: 5,
      totalModules: 5,
      estimatedCompletion: 'Completed'
    },
    {
      id: 2,
      title: 'Password Safety',
      category: 'Authentication',
      progress: 60,
      timeSpent: 8,
      lastAccessed: '2025-11-14',
      modulesCompleted: 2,
      totalModules: 4,
      estimatedCompletion: '2025-11-17'
    },
    {
      id: 3,
      title: 'Safe Browsing',
      category: 'Web Security',
      progress: 30,
      timeSpent: 5,
      lastAccessed: '2025-11-12',
      modulesCompleted: 2,
      totalModules: 6,
      estimatedCompletion: '2025-11-20'
    },
    {
      id: 4,
      title: 'Social Engineering',
      category: 'Human Psychology',
      progress: 0,
      timeSpent: 0,
      lastAccessed: '2025-11-10',
      modulesCompleted: 0,
      totalModules: 7,
      estimatedCompletion: 'Not started'
    },
    {
      id: 5,
      title: 'Mobile Security',
      category: 'Device Security',
      progress: 0,
      timeSpent: 0,
      lastAccessed: '2025-11-08',
      modulesCompleted: 0,
      totalModules: 5,
      estimatedCompletion: 'Not started'
    }
  ];

  const learningStreak: LearningStreak = {
    currentStreak: 5,
    longestStreak: 12,
    lastActive: '2025-11-15'
  };

  const achievements: Achievement[] = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first tutorial',
      icon: '🏁',
      earned: true,
      dateEarned: '2025-11-10'
    },
    {
      id: 2,
      title: 'Security Savvy',
      description: 'Complete 3 tutorials',
      icon: '🛡️',
      earned: false
    },
    {
      id: 3,
      title: 'Knowledge Keeper',
      description: 'Maintain a 7-day learning streak',
      icon: '🔥',
      earned: false
    },
    {
      id: 4,
      title: 'Quiz Master',
      description: 'Score 90% or higher on a quiz',
      icon: '🧠',
      earned: false
    },
    {
      id: 5,
      title: 'Cyber Champion',
      description: 'Complete all beginner tutorials',
      icon: '🏆',
      earned: false
    }
  ];

  // Chart data
  const progressData = [
    { name: 'Mon', progress: 20 },
    { name: 'Tue', progress: 45 },
    { name: 'Wed', progress: 30 },
    { name: 'Thu', progress: 60 },
    { name: 'Fri', progress: 40 },
    { name: 'Sat', progress: 75 },
    { name: 'Sun', progress: 90 },
  ];

  const categoryData = [
    { name: 'Email Security', value: 35 },
    { name: 'Authentication', value: 25 },
    { name: 'Web Security', value: 20 },
    { name: 'Device Security', value: 15 },
    { name: 'Human Psychology', value: 5 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'];

  const overallProgress = Math.round(
    tutorialProgress.reduce((sum, t) => sum + t.progress, 0) / tutorialProgress.length
  );

  const completedTutorials = tutorialProgress.filter(t => t.progress === 100).length;
  const inProgressTutorials = tutorialProgress.filter(t => t.progress > 0 && t.progress < 100).length;
  const totalTimeSpent = tutorialProgress.reduce((sum, t) => sum + t.timeSpent, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Learning Progress</h1>
        <p className="text-slate-600">Track your cybersecurity education journey</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{overallProgress}%</div>
                <div className="text-sm text-slate-500">Overall Progress</div>
              </div>
            </div>
            <Progress value={overallProgress} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{completedTutorials}</div>
                <div className="text-sm text-slate-500">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{inProgressTutorials}</div>
                <div className="text-sm text-slate-500">In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{totalTimeSpent}m</div>
                <div className="text-sm text-slate-500">Time Spent</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Progress Over Time */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>Daily progress over the past week</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={timeRange === 'week' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setTimeRange('week')}
                >
                  Week
                </Button>
                <Button 
                  variant={timeRange === 'month' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setTimeRange('month')}
                >
                  Month
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="progress" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Knowledge Distribution</CardTitle>
            <CardDescription>Topics you've focused on</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tutorial Progress */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Tutorial Progress</CardTitle>
              <CardDescription>Detailed breakdown of your learning</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {tutorialProgress.map((tutorial) => (
                  <div key={tutorial.id} className="border border-slate-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{tutorial.title}</h3>
                        <Badge variant="secondary" className="mt-1">
                          {tutorial.category}
                        </Badge>
                      </div>
                      <Badge variant={tutorial.progress === 100 ? 'default' : 'outline'}>
                        {tutorial.progress}%
                      </Badge>
                    </div>
                    
                    <Progress value={tutorial.progress} className="mb-3" />
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-slate-500">Modules</div>
                        <div>{tutorial.modulesCompleted}/{tutorial.totalModules}</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Time Spent</div>
                        <div>{tutorial.timeSpent}m</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Last Accessed</div>
                        <div>{tutorial.lastAccessed}</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Est. Completion</div>
                        <div>{tutorial.estimatedCompletion}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Learning Streak */}
          <Card>
            <CardHeader>
              <CardTitle>Learning Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="bg-orange-100 p-4 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-12 w-12 text-orange-600" />
                </div>
                <div className="text-3xl font-bold mb-1">{learningStreak.currentStreak} days</div>
                <p className="text-slate-600 mb-4">Current streak</p>
                <div className="text-sm text-slate-500">
                  Longest streak: {learningStreak.longestStreak} days
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Unlock badges as you learn</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id} 
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      achievement.earned 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className={`font-medium ${achievement.earned ? 'text-green-800' : 'text-slate-800'}`}>
                        {achievement.title}
                      </div>
                      <div className="text-sm text-slate-600">{achievement.description}</div>
                      {achievement.earned && achievement.dateEarned && (
                        <div className="text-xs text-green-600 mt-1">
                          Earned on {achievement.dateEarned}
                        </div>
                      )}
                    </div>
                    {achievement.earned ? (
                      <Badge variant="default">Earned</Badge>
                    ) : (
                      <Badge variant="secondary">Locked</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}