"use client";

import { Search, Bell, Plus, Menu, ArrowLeft, Settings, User, LogOut, Shield, Zap, Check, Moon, Sun, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

const NOTIFICATIONS = [
  { id: 1, text: "New campaign 'Summer Sale' is performing 20% better than average.", time: "2m ago", unread: true },
  { id: 2, text: "AI has generated 5 new high-converting subject lines.", time: "1h ago", unread: true },
  { id: 3, text: "Database synchronization complete.", time: "5h ago", unread: false },
];

const SETTINGS_OPTIONS = [
  { icon: <User className="w-4 h-4" />, label: "Account Settings" },
  { icon: <Shield className="w-4 h-4" />, label: "Privacy & Security" },
  { icon: <Zap className="w-4 h-4" />, label: "Integration API" },
];

const TopBar = ({ onToggleMenu, onBack }: { onToggleMenu: () => void, onBack?: () => void }) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  if (!mounted) return null;

  return (
    <header className="h-16 border-b border-foreground/20 bg-background px-3 md:px-6 flex items-center justify-between gap-2 md:gap-4 sticky top-0 z-40">
      <div className={`flex items-center gap-1 md:gap-3 ${isSearchOpen ? 'hidden' : 'flex'}`}>
        <button 
          onClick={onToggleMenu}
          className="p-2 -ml-2 text-foreground/60 hover:text-foreground lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <button 
          onClick={onBack}
          className="flex items-center gap-1 md:gap-2 text-foreground/60 hover:text-foreground transition-all cursor-pointer group px-2 py-1 rounded-md"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">Back</span>
        </button>
      </div>

      {/* Search - Desktop and Mobile Toggle */}
      <div className={`flex-1 max-w-xl transition-all duration-300 ${isSearchOpen ? 'flex' : 'hidden sm:block'}`}>
        <div className="relative w-full flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <input
              type="text"
              placeholder="Search..."
              autoFocus={isSearchOpen}
              className="w-full bg-foreground/5 border border-foreground/20 rounded-lg pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:border-foreground/40 transition-all cursor-text"
            />
          </div>
          {isSearchOpen && (
            <button onClick={() => setIsSearchOpen(false)} className="sm:hidden p-2 text-foreground/40">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
      
      {/* Right Actions */}
      <div className={`items-center gap-1 md:gap-3 ${isSearchOpen ? 'hidden sm:flex' : 'flex'}`} ref={dropdownRef}>
        {/* Mobile Search Toggle */}
        <button 
          onClick={() => setIsSearchOpen(true)}
          className="p-2 text-foreground/60 hover:text-foreground transition-all cursor-pointer rounded-lg hover:bg-foreground/5 sm:hidden"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 text-foreground/60 hover:text-foreground transition-all cursor-pointer rounded-lg hover:bg-foreground/5"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('notifications')}
            className={`p-2 transition-all cursor-pointer rounded-lg relative ${activeDropdown === 'notifications' ? 'bg-foreground text-background' : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'}`}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-foreground rounded-full border-2 border-background" />
          </button>

          <AnimatePresence>
            {activeDropdown === 'notifications' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute right-[-60px] sm:right-0 mt-3 w-[calc(100vw-32px)] sm:w-80 bg-background border border-foreground/20 rounded-xl shadow-2xl overflow-hidden"
              >
                <div className="p-4 border-b border-foreground/20 bg-foreground/5">
                  <h3 className="text-xs font-black uppercase tracking-widest">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto bg-background">
                  {NOTIFICATIONS.map(n => (
                    <div key={n.id} className="p-4 border-b border-foreground/10 last:border-0 hover:bg-foreground/5 cursor-pointer transition-colors group">
                      <p className={`text-xs mb-1 transition-colors ${n.unread ? 'text-foreground font-black' : 'text-foreground/60 group-hover:text-foreground'}`}>{n.text}</p>
                      <span className="text-[10px] text-foreground/40 group-hover:text-foreground/60 transition-colors">{n.time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Settings */}
        <div className="relative">
          <button 
            onClick={() => toggleDropdown('settings')}
            className={`p-2 transition-all cursor-pointer rounded-lg ${activeDropdown === 'settings' ? 'bg-foreground text-background' : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'}`}
          >
            <Settings className="w-5 h-5" />
          </button>

          <AnimatePresence>
            {activeDropdown === 'settings' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute right-[-30px] sm:right-0 mt-3 w-56 bg-background border border-foreground/20 rounded-xl shadow-2xl overflow-hidden p-2"
              >
                {SETTINGS_OPTIONS.map((opt, i) => (
                  <button key={i} className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/10 hover:text-foreground transition-all text-xs font-bold cursor-pointer text-left">
                    {opt.icon} {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative border-l border-foreground/20 ml-1 pl-2 md:pl-3">
          <button 
            onClick={() => toggleDropdown('profile')}
            className="flex items-center gap-2 md:gap-3 group cursor-pointer"
          >
            <div className="text-right hidden md:block">
              <div className="text-sm font-black group-hover:text-foreground transition-colors">John Doe</div>
              <div className="text-[9px] text-foreground/40 font-black uppercase">Verified</div>
            </div>
            <div className={`w-8 h-8 md:w-9 md:h-9 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-black ring-2 transition-all ${activeDropdown === 'profile' ? 'ring-foreground' : 'ring-foreground/20 group-hover:ring-foreground/50'}`}>
              JD
            </div>
          </button>

          <AnimatePresence>
            {activeDropdown === 'profile' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-3 w-48 sm:w-64 bg-background border border-foreground/20 rounded-xl shadow-2xl overflow-hidden p-2"
              >
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/5 transition-all text-xs font-bold cursor-pointer text-left">
                  <User className="w-4 h-4" /> View Profile
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/5 transition-all text-xs font-bold cursor-pointer text-left border-t border-foreground/10 mt-2 pt-4">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
