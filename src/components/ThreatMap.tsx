import { useState } from 'react';
import { Filter, TrendingUp, AlertTriangle, Shield, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';
import VanillaLeafletMap from './VanillaLeafletMap';

export default function ThreatMap() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['all']);

  const threatTypes = [
    { type: 'Phishing', color: '#3b82f6', active: true },
    { type: 'Scams', color: '#ef4444', active: true },
    { type: 'Data Breach', color: '#f97316', active: true },
    { type: 'Malware', color: '#a855f7', active: true },
    { type: 'Ransomware', color: '#ec4899', active: true },
  ];

  const provinces = [
    { name: 'Gauteng', threats: 542, risk: 'high', color: '#ef4444' },
    { name: 'Western Cape', threats: 387, risk: 'high', color: '#f97316' },
    { name: 'KwaZulu-Natal', threats: 298, risk: 'medium', color: '#f59e0b' },
    { name: 'Eastern Cape', threats: 156, risk: 'medium', color: '#f59e0b' },
    { name: 'Limpopo', threats: 123, risk: 'low', color: '#84cc16' },
    { name: 'Mpumalanga', threats: 98, risk: 'low', color: '#84cc16' },
    { name: 'North West', threats: 87, risk: 'low', color: '#84cc16' },
    { name: 'Free State', threats: 76, risk: 'low', color: '#84cc16' },
    { name: 'Northern Cape', threats: 45, risk: 'low', color: '#84cc16' },
  ];

  const threatTrends = [
    { month: 'Jan', phishing: 120, scams: 80, malware: 45, dataBreaches: 15 },
    { month: 'Feb', phishing: 145, scams: 95, malware: 52, dataBreaches: 18 },
    { month: 'Mar', phishing: 168, scams: 110, malware: 58, dataBreaches: 22 },
    { month: 'Apr', phishing: 189, scams: 125, malware: 64, dataBreaches: 28 },
    { month: 'May', phishing: 210, scams: 142, malware: 71, dataBreaches: 32 },
    { month: 'Jun', phishing: 195, scams: 135, malware: 68, dataBreaches: 35 },
  ];

  const threatDistribution = [
    { name: 'Phishing', value: 35, color: '#3b82f6' },
    { name: 'Scams', value: 25, color: '#ef4444' },
    { name: 'Malware', value: 20, color: '#a855f7' },
    { name: 'Data Breach', value: 12, color: '#f97316' },
    { name: 'Ransomware', value: 8, color: '#ec4899' },
  ];

  const recentIncidents = [
    {
      id: 1,
      type: 'Phishing',
      location: 'Johannesburg',
      severity: 'high',
      description: 'Banking credential phishing campaign targeting major banks',
      time: '2 hours ago',
    },
    {
      id: 2,
      type: 'Scam',
      location: 'Cape Town',
      severity: 'critical',
      description: 'Investment scam targeting elderly victims',
      time: '4 hours ago',
    },
    {
      id: 3,
      type: 'Data Breach',
      location: 'Durban',
      severity: 'high',
      description: 'Customer database exposure at retail chain',
      time: '6 hours ago',
    },
    {
      id: 4,
      type: 'Malware',
      location: 'Pretoria',
      severity: 'medium',
      description: 'Mobile banking trojan distributed via fake apps',
      time: '8 hours ago',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="mb-2">Threat Map & Analytics</h1>
        <p className="text-slate-600">
          Real-time visualization of cybersecurity threats across South Africa
        </p>
      </motion.div>

      {/* Threat Type Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-slate-500" />
                <span className="text-sm">Filter by threat type:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {threatTypes.map((threat) => (
                  <Badge
                    key={threat.type}
                    variant="outline"
                    className="cursor-pointer hover:bg-slate-100 transition-colors"
                    style={{ borderColor: threat.color, color: threat.color }}
                  >
                    {threat.type}
                    {threat.active && <X className="h-3 w-3 ml-1" />}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Threat Distribution Map</CardTitle>
              <CardDescription>Color-coded risk zones across South Africa</CardDescription>
            </CardHeader>
            <CardContent>
              <VanillaLeafletMap />
            </CardContent>
          </Card>
        </motion.div>

        {/* Province Rankings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Province Rankings</CardTitle>
              <CardDescription>Threats by region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {provinces.map((province, index) => (
                  <div key={province.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span className="text-slate-500">{index + 1}.</span>
                        <span>{province.name}</span>
                      </span>
                      <Badge
                        variant="outline"
                        style={{ borderColor: province.color, color: province.color }}
                      >
                        {province.threats}
                      </Badge>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(province.threats / 542) * 100}%`,
                          backgroundColor: province.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts */}
      <Tabs defaultValue="trends" className="mb-8">
        <TabsList className="mb-6">
          <TabsTrigger value="trends">Threat Trends</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="incidents">Recent Incidents</TabsTrigger>
        </TabsList>

        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle>Threat Trends Over Time</CardTitle>
              <CardDescription>Monthly threat activity by category</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={threatTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="phishing" stroke="#3b82f6" strokeWidth={2} name="Phishing" />
                  <Line type="monotone" dataKey="scams" stroke="#ef4444" strokeWidth={2} name="Scams" />
                  <Line type="monotone" dataKey="malware" stroke="#a855f7" strokeWidth={2} name="Malware" />
                  <Line type="monotone" dataKey="dataBreaches" stroke="#f97316" strokeWidth={2} name="Data Breaches" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Threat Type Distribution</CardTitle>
                <CardDescription>Breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={threatDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {threatDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Threats by Province</CardTitle>
                <CardDescription>Top affected regions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={provinces.slice(0, 5)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="threats" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="incidents">
          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
              <CardDescription>Latest reported cybersecurity threats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentIncidents.map((incident) => (
                  <div
                    key={incident.id}
                    className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <AlertTriangle
                          className={`h-5 w-5 ${
                            incident.severity === 'critical'
                              ? 'text-red-600'
                              : incident.severity === 'high'
                              ? 'text-orange-600'
                              : 'text-yellow-600'
                          }`}
                        />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline">{incident.type}</Badge>
                            <Badge
                              variant="outline"
                              className={
                                incident.severity === 'critical'
                                  ? 'border-red-600 text-red-600'
                                  : incident.severity === 'high'
                                  ? 'border-orange-600 text-orange-600'
                                  : 'border-yellow-600 text-yellow-600'
                              }
                            >
                              {incident.severity}
                            </Badge>
                          </div>
                          <h4 className="mb-1">{incident.location}</h4>
                        </div>
                      </div>
                      <span className="text-xs text-slate-500">{incident.time}</span>
                    </div>
                    <p className="text-sm text-slate-600 ml-8">{incident.description}</p>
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