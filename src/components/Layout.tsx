import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, BookOpen, Map, Bell, FolderOpen, User, Search, Sun, Moon, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import React from 'react';
import { useTheme } from 'next-themes';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navItems = [
    { path: '', label: 'Home', icon: Home },
    { path: 'tutorials', label: 'Tutorials', icon: BookOpen },
    { path: 'threat-map', label: 'Threat Map', icon: Map },
    { path: 'alerts', label: 'Alerts', icon: Bell },
    { path: 'resources', label: 'Resources', icon: FolderOpen },
    { path: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/app" className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-slate-900">CyberSafe SA</h1>
                <p className="text-xs text-slate-500">Cybersecurity Awareness Platform</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const fullPath = item.path ? `/app/${item.path}` : '/app';
                const isActive = location.pathname === fullPath || (location.pathname === '/app' && item.path === '');
                return (
                  <Link key={item.path} to={fullPath}>
                    <Button
                      variant={isActive ? 'default' : 'ghost'}
                      className="gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
              <Link to="/app/search">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Search className="h-4 w-4" />
                  <span className="sr-only md:not-sr-only">Search</span>
                </Button>
              </Link>
              <Link to="/app/notifications">
                <Button variant="ghost" size="sm" className="gap-2 relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
                  <span className="sr-only md:not-sr-only">Notifications</span>
                </Button>
              </Link>
            </nav>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-slate-200">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const fullPath = item.path ? `/app/${item.path}` : '/app';
                  const isActive = location.pathname === fullPath || (location.pathname === '/app' && item.path === '');
                  return (
                    <Link key={item.path} to={fullPath} onClick={() => setMobileMenuOpen(false)}>
                      <Button
                        variant={isActive ? 'default' : 'ghost'}
                        className="w-full justify-start gap-2"
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </Button>
                    </Link>
                  );
                })}
                <Link to="/app/search" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                  >
                    <Search className="h-4 w-4" />
                    Search
                  </Button>
                </Link>
                <Link to="/app/notifications" onClick={() => setMobileMenuOpen(false)}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-2"
                >
                  <Bell className="h-4 w-4" />
                  Notifications
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="w-full justify-start gap-2"
                onClick={() => {
                  setTheme(theme === 'dark' ? 'light' : 'dark');
                  setMobileMenuOpen(false);
                }}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-blue-400" />
                <span>CyberSafe SA</span>
              </div>
              <p className="text-slate-400 text-sm">
                Empowering South Africans with cybersecurity awareness and digital safety education.
              </p>
            </div>
            <div>
              <h3 className="mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4">Emergency Contacts</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>SAPS Cybercrime: 012 393 2222</li>
                <li>Cybercrime Hub: cybercrime@saps.gov.za</li>
                <li>Emergency: 10111</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
            © 2025 CyberSafe SA. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
