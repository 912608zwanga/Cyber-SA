import { useState, useEffect } from 'react';
import { Bell, X, CheckCircle, AlertTriangle, Info, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';

interface Notification {
  id: number;
  title: string;
  description: string;
  type: 'security' | 'update' | 'alert' | 'info';
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'New Phishing Campaign Detected',
      description: 'A new phishing campaign targeting South African banks has been identified. Be cautious of suspicious emails.',
      type: 'alert',
      timestamp: '2 hours ago',
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      title: 'Security Update Available',
      description: 'Update your antivirus software to protect against the latest threats.',
      type: 'update',
      timestamp: '4 hours ago',
      read: true,
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Password Expiring Soon',
      description: 'Your password for the CyberSafe account will expire in 7 days. Please update it.',
      type: 'security',
      timestamp: '1 day ago',
      read: false,
      priority: 'medium'
    },
    {
      id: 4,
      title: 'Weekly Security Tip',
      description: 'Enable two-factor authentication on all your important accounts for enhanced security.',
      type: 'info',
      timestamp: '2 days ago',
      read: true,
      priority: 'low'
    },
    {
      id: 5,
      title: 'Critical Vulnerability Found',
      description: 'A critical vulnerability has been discovered in a popular software. Immediate action required.',
      type: 'alert',
      timestamp: '3 days ago',
      read: false,
      priority: 'critical'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [showSettings, setShowSettings] = useState(false);

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'security': return <Shield className="h-4 w-4" />;
      case 'update': return <CheckCircle className="h-4 w-4" />;
      case 'alert': return <AlertTriangle className="h-4 w-4" />;
      case 'info': return <Info className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'security': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'update': return 'bg-green-100 text-green-800 border-green-200';
      case 'alert': return 'bg-red-100 text-red-800 border-red-200';
      case 'info': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-gray-100';
      case 'medium': return 'bg-blue-100';
      case 'high': return 'bg-orange-100';
      case 'critical': return 'bg-red-100';
      default: return 'bg-gray-100';
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read;
    if (filter === 'read') return notification.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="mb-2">Notifications</h1>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="text-lg py-1 px-3">
              {unreadCount} unread
            </Badge>
          )}
        </div>
        <p className="text-slate-600">Stay informed about security alerts and updates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Manage your notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-slate-500">Receive alerts via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-slate-500">Receive alerts in-app</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Security Alerts</p>
                    <p className="text-sm text-slate-500">Critical security notifications</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Weekly Tips</p>
                    <p className="text-sm text-slate-500">Cybersecurity best practices</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setShowSettings(!showSettings)}
              >
                {showSettings ? 'Hide Settings' : 'Advanced Settings'}
              </Button>
              
              {showSettings && (
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Quiet Hours</p>
                      <p className="text-sm text-slate-500">Don't disturb between 10pm-7am</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Location-Based Alerts</p>
                      <p className="text-sm text-slate-500">Threats in your area</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-2">
              <Button 
                variant={filter === 'all' ? 'default' : 'outline'} 
                onClick={() => setFilter('all')}
              >
                All
              </Button>
              <Button 
                variant={filter === 'unread' ? 'default' : 'outline'} 
                onClick={() => setFilter('unread')}
              >
                Unread
              </Button>
              <Button 
                variant={filter === 'read' ? 'default' : 'outline'} 
                onClick={() => setFilter('read')}
              >
                Read
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                Mark All as Read
              </Button>
              <Button 
                variant="outline" 
                onClick={clearAll}
                disabled={notifications.length === 0}
              >
                Clear All
              </Button>
            </div>
          </div>

          {/* Notifications List */}
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Bell className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">
                  {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
                </h3>
                <p className="text-slate-500">
                  {filter === 'unread' 
                    ? "You're all caught up! Check back later for new notifications." 
                    : "You don't have any notifications at the moment."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredNotifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`${!notification.read ? 'border-blue-300 bg-blue-50/50' : ''}`}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className={`flex-shrink-0 p-2 rounded-full ${getPriorityColor(notification.priority)}`}>
                        {getTypeIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className={`font-medium ${!notification.read ? 'text-blue-900' : ''}`}>
                              {notification.title}
                            </h3>
                            <p className="text-slate-600 mt-1">{notification.description}</p>
                          </div>
                          
                          <div className="flex gap-2">
                            {!notification.read && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                              >
                                Mark as Read
                              </Button>
                            )}
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-3">
                          <Badge className={getTypeColor(notification.type)}>
                            {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                          </Badge>
                          <Badge variant="secondary" className={getPriorityColor(notification.priority)}>
                            {notification.priority.charAt(0).toUpperCase() + notification.priority.slice(1)}
                          </Badge>
                          <span className="text-sm text-slate-500">{notification.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}