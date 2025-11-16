import { useState, useEffect } from 'react';
import { Search as SearchIcon, X, BookOpen, Map, Bell, FileText, Video, Mic } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface SearchResult {
  id: number;
  title: string;
  description: string;
  type: 'tutorial' | 'threat' | 'alert' | 'resource' | 'video' | 'audio';
  category: string;
  url: string;
}

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock search data - in a real app, this would come from an API
  const mockSearchData: SearchResult[] = [
    {
      id: 1,
      title: 'Phishing Identification Guide',
      description: 'Learn to spot phishing emails and messages with our comprehensive guide',
      type: 'resource',
      category: 'Email Security',
      url: '/resources'
    },
    {
      id: 2,
      title: 'Understanding Ransomware',
      description: 'How ransomware works and how to protect yourself from these attacks',
      type: 'tutorial',
      category: 'Malware',
      url: '/tutorials'
    },
    {
      id: 3,
      title: 'Johannesburg Cyber Attack',
      description: 'Recent cyber attack targeting financial institutions in Johannesburg',
      type: 'threat',
      category: 'Financial',
      url: '/threat-map'
    },
    {
      id: 4,
      title: 'New Banking Scam Alert',
      description: 'Warning about a new banking scam circulating via SMS messages',
      type: 'alert',
      category: 'Banking',
      url: '/alerts'
    },
    {
      id: 5,
      title: 'Password Security Best Practices',
      description: 'Video tutorial on creating and managing secure passwords',
      type: 'video',
      category: 'Authentication',
      url: '/tutorials'
    },
    {
      id: 6,
      title: 'Social Engineering Awareness',
      description: 'Audio skit demonstrating common social engineering tactics',
      type: 'audio',
      category: 'Social Engineering',
      url: '/resources'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tutorial': return <BookOpen className="h-4 w-4" />;
      case 'threat': return <Map className="h-4 w-4" />;
      case 'alert': return <Bell className="h-4 w-4" />;
      case 'resource': return <FileText className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'audio': return <Mic className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'tutorial': return 'bg-blue-100 text-blue-800';
      case 'threat': return 'bg-purple-100 text-purple-800';
      case 'alert': return 'bg-red-100 text-red-800';
      case 'resource': return 'bg-green-100 text-green-800';
      case 'video': return 'bg-indigo-100 text-indigo-800';
      case 'audio': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const results = mockSearchData.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
      setIsLoading(false);
    }, 500);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  useEffect(() => {
    if (searchQuery) {
      handleSearch();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Search</h1>
        <p className="text-slate-600">Find tutorials, resources, threats, and alerts</p>
      </div>

      {/* Search Input */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="relative">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <Input
                  placeholder="Search for tutorials, resources, threats, alerts..."
                  className="pl-10 py-6 text-lg"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                    onClick={clearSearch}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <Button size="lg" className="px-6" onClick={handleSearch}>
                Search
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchQuery && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">
              Search Results {searchResults.length > 0 && `(${searchResults.length})`}
            </h2>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : searchResults.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <SearchIcon className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No results found</h3>
                <p className="text-slate-500">
                  We couldn't find any results for "{searchQuery}". Try different keywords.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((result) => (
                <Card key={result.id} className="hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg mb-1">{result.title}</CardTitle>
                        <CardDescription>{result.description}</CardDescription>
                      </div>
                      <Badge className={`${getTypeColor(result.type)} gap-1`}>
                        {getTypeIcon(result.type)}
                        {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{result.category}</Badge>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Popular Search Categories */}
      {!searchQuery && (
        <div>
          <h2 className="mb-6">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Phishing', 'Ransomware', 'Passwords', 'Social Engineering', 'Banking Security', 'Mobile Security'].map((category) => (
              <Card 
                key={category} 
                className="cursor-pointer hover:shadow-md transition-all text-center"
                onClick={() => setSearchQuery(category)}
              >
                <CardContent className="p-6">
                  <div className="bg-blue-100 p-3 rounded-lg inline-block mb-3">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="font-medium">{category}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}