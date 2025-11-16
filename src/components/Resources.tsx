import { useState } from 'react';
import { Download, FileText, Video, Mic, ExternalLink, Send, Phone, Mail, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

export default function Resources() {
  const [reportForm, setReportForm] = useState({
    name: '',
    email: '',
    phone: '',
    incidentType: '',
    description: '',
  });

  const infographics = [
    {
      id: 1,
      title: 'Phishing Identification Guide',
      description: 'Learn to spot phishing emails and messages',
      format: 'PDF',
      size: '2.4 MB',
      downloads: 1245,
      image: 'https://images.unsplash.com/photo-1627782794775-f07d8f3f3855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmZvZ3JhcGhpYyUyMHBvc3RlciUyMGRlc2lnbnxlbnwxfHx8fDE3NjMxOTkyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      title: 'Password Security Poster',
      description: 'Best practices for creating strong passwords',
      format: 'PDF',
      size: '1.8 MB',
      downloads: 987,
      image: 'https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMHNoaWVsZHxlbnwxfHx8fDE3NjMxOTkyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'Social Engineering Defense',
      description: 'Recognize and prevent manipulation tactics',
      format: 'PDF',
      size: '3.1 MB',
      downloads: 756,
      image: 'https://images.unsplash.com/photo-1763057802423-188686bffa14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGF3YXJlbmVzc3xlbnwxfHx8fDE3NjMxOTkyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      title: 'Mobile Security Checklist',
      description: 'Essential steps to secure your smartphone',
      format: 'PDF',
      size: '1.5 MB',
      downloads: 1123,
      image: 'https://images.unsplash.com/photo-1627782794775-f07d8f3f3855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmZvZ3JhcGhpYyUyMHBvc3RlciUyMGRlc2lnbnxlbnwxfHx8fDE3NjMxOTkyMjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const videoResources = [
    {
      id: 1,
      title: 'Understanding Phishing Attacks',
      duration: '5:30',
      views: 8234,
      description: 'Visual guide to identifying phishing attempts',
    },
    {
      id: 2,
      title: 'Creating Secure Passwords',
      duration: '3:45',
      views: 6789,
      description: 'Step-by-step password security tutorial',
    },
    {
      id: 3,
      title: 'Two-Factor Authentication Setup',
      duration: '4:20',
      views: 5432,
      description: 'How to enable 2FA on popular platforms',
    },
  ];

  const audioSkits = [
    {
      id: 1,
      title: 'The Phishing Call',
      duration: '2:15',
      description: 'Dramatization of a typical vishing (voice phishing) scam',
    },
    {
      id: 2,
      title: 'Romance Scam Warning',
      duration: '3:00',
      description: 'Real-life inspired story about online dating fraud',
    },
    {
      id: 3,
      title: 'Investment Scheme Alert',
      duration: '2:45',
      description: 'How fraudulent investment schemes operate',
    },
  ];

  const authorities = [
    {
      name: 'SAPS Cybercrime Hub',
      description: 'South African Police Service cybercrime reporting',
      phone: '012 393 2222',
      email: 'cybercrime@saps.gov.za',
      website: 'www.saps.gov.za',
    },
    {
      name: 'Cybersecurity Hub',
      description: 'National cybersecurity awareness and support',
      phone: '087 940 2011',
      email: 'info@cybersecurityhub.gov.za',
      website: 'www.cybersecurityhub.gov.za',
    },
    {
      name: 'Banking Association SA',
      description: 'Banking fraud and security support',
      phone: '011 645 6700',
      email: 'info@banking.org.za',
      website: 'www.banking.org.za',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Incident report submitted successfully! We will review your report and contact you if needed.');
    setReportForm({
      name: '',
      email: '',
      phone: '',
      incidentType: '',
      description: '',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="mb-2">Resources & Reporting</h1>
        <p className="text-slate-600">
          Access educational materials and report cybersecurity incidents
        </p>
      </motion.div>

      <Tabs defaultValue="downloads" className="mb-8">
        <TabsList className="mb-6">
          <TabsTrigger value="downloads">Downloads</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="report">Report Incident</TabsTrigger>
          <TabsTrigger value="contacts">Emergency Contacts</TabsTrigger>
        </TabsList>

        {/* Downloads Tab */}
        <TabsContent value="downloads">
          <div className="mb-8">
            <h2 className="mb-4">Downloadable Infographics & Posters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {infographics.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-all h-full group">
                    <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                      <ImageWithFallback
                        src={resource.image}
                        alt={resource.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{resource.title}</CardTitle>
                      <CardDescription>{resource.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-slate-600 mb-4">
                        <span>{resource.format}</span>
                        <span>{resource.size}</span>
                      </div>
                      <Button className="w-full gap-2">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                      <p className="text-xs text-slate-500 text-center mt-2">
                        {resource.downloads.toLocaleString()} downloads
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-purple-600" />
                    <div>
                      <h3>Complete Security Guide</h3>
                      <p className="text-sm text-slate-600">
                        Comprehensive cybersecurity handbook for South Africans
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Full Guide (12 MB)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Media Tab */}
        <TabsContent value="media">
          <div className="space-y-8">
            {/* Video Resources */}
            <div>
              <h2 className="mb-4">Educational Videos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videoResources.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="hover:shadow-lg transition-all h-full">
                      <CardContent className="p-6">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg p-8 mb-4 flex items-center justify-center">
                          <Video className="h-16 w-16 text-white" />
                        </div>
                        <h3 className="mb-2">{video.title}</h3>
                        <p className="text-sm text-slate-600 mb-4">{video.description}</p>
                        <div className="flex items-center justify-between text-sm text-slate-600 mb-4">
                          <Badge variant="outline">{video.duration}</Badge>
                          <span>{video.views.toLocaleString()} views</span>
                        </div>
                        <Button className="w-full gap-2">
                          <Video className="h-4 w-4" />
                          Watch Now
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Audio Skits */}
            <div>
              <h2 className="mb-4">Audio Awareness Skits</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {audioSkits.map((audio, index) => (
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
                              <Mic className="h-6 w-6 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <h4 className="mb-1">{audio.title}</h4>
                              <p className="text-sm text-slate-600">{audio.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 ml-4">
                            <Badge variant="outline">{audio.duration}</Badge>
                            <Button size="sm" className="gap-2">
                              <Mic className="h-4 w-4" />
                              Listen
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Report Incident Tab */}
        <TabsContent value="report">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Report a Cybersecurity Incident</CardTitle>
                  <CardDescription>
                    Help us protect others by reporting suspicious activity or incidents
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={reportForm.name}
                        onChange={(e) => setReportForm({ ...reportForm, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={reportForm.email}
                        onChange={(e) => setReportForm({ ...reportForm, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={reportForm.phone}
                        onChange={(e) => setReportForm({ ...reportForm, phone: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="incidentType">Incident Type</Label>
                      <Input
                        id="incidentType"
                        placeholder="e.g., Phishing, Scam, Data Breach"
                        value={reportForm.incidentType}
                        onChange={(e) => setReportForm({ ...reportForm, incidentType: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Incident Description</Label>
                      <Textarea
                        id="description"
                        rows={5}
                        placeholder="Please provide as much detail as possible about the incident..."
                        value={reportForm.description}
                        onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full gap-2">
                      <Send className="h-4 w-4" />
                      Submit Report
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h3 className="text-blue-900 mb-2">Important Information</h3>
                      <ul className="space-y-2 text-sm text-blue-800">
                        <li>• All reports are confidential and anonymous</li>
                        <li>• Your information helps protect others</li>
                        <li>• We may contact you for additional details</li>
                        <li>• For emergencies, contact SAPS immediately</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>What to Include</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex gap-2">
                      <span className="text-blue-600 flex-shrink-0">✓</span>
                      <span>Date and time of the incident</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 flex-shrink-0">✓</span>
                      <span>Names or contact details of suspicious parties</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 flex-shrink-0">✓</span>
                      <span>URLs, phone numbers, or email addresses involved</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 flex-shrink-0">✓</span>
                      <span>Screenshots or evidence (if available)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 flex-shrink-0">✓</span>
                      <span>Financial losses (if applicable)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        {/* Emergency Contacts Tab */}
        <TabsContent value="contacts">
          <div>
            <h2 className="mb-4">Trusted Cybersecurity Authorities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {authorities.map((authority, index) => (
                <motion.div
                  key={authority.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all">
                    <CardHeader>
                      <CardTitle>{authority.name}</CardTitle>
                      <CardDescription>{authority.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="h-4 w-4 text-blue-600" />
                        <span>{authority.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-blue-600" />
                        <span className="break-all">{authority.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <ExternalLink className="h-4 w-4 text-blue-600" />
                        <a
                          href={`https://${authority.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {authority.website}
                        </a>
                      </div>
                      <Button variant="outline" className="w-full mt-4">
                        Contact Now
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <AlertCircle className="h-8 w-8 text-red-600 flex-shrink-0" />
                    <div>
                      <h3 className="text-red-900 mb-2">Emergency Situations</h3>
                      <p className="text-red-800 mb-4">
                        If you are experiencing an active cybersecurity emergency, financial fraud,
                        or identity theft, contact the authorities immediately:
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <Button variant="destructive" size="lg" className="gap-2">
                          <Phone className="h-5 w-5" />
                          Call 10111 (Emergency)
                        </Button>
                        <Button variant="outline" size="lg" className="gap-2">
                          <Phone className="h-5 w-5" />
                          Call 012 393 2222 (Cybercrime)
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
