"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { 
  Plus, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  Mail, 
  User, 
  CircleUser, 
  UsersRound,
  Star,
  Archive
} from "lucide-react";

interface UserItem {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
  company: any;
  phone: string;
  email: string;
}

const Sidebar = ({ 
  activeFolder, 
  setActiveFolder, 
  favoritesCount, 
  archivedCount,
  onSelect,
  onNewCampaign,
  onUserClick
}: { 
  activeFolder: string, 
  setActiveFolder: (f: any) => void, 
  favoritesCount: number,
  archivedCount: number,
  onSelect?: () => void,
  onNewCampaign?: () => void,
  onUserClick?: (u: UserItem) => void
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [users, setUsers] = useState<UserItem[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users?limit=5")
      .then(res => res.json())
      .then(data => setUsers(data.users));
  }, []);

  const handleFolderSelect = (folder: any) => {
    setActiveFolder(folder);
    if (onSelect) onSelect();
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`
        relative h-full border-r border-border bg-background
        transition-all duration-300 flex flex-col z-50
        ${collapsed ? "w-20" : "w-72"}
      `}
    >
      <div className="p-6 flex items-center justify-between">
        {!collapsed ? (
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-foreground" />
            <h2 className="font-black text-xs uppercase tracking-[0.2em] text-foreground">Inbox</h2>
          </div>
        ) : (
          <Mail className="w-5 h-5 mx-auto text-foreground" />
        )}
      </div>

      <div className="px-4 mb-6">
        <button 
          onClick={onNewCampaign}
          className={`w-full bg-foreground text-background py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:opacity-90 cursor-pointer flex items-center justify-center gap-2 ${collapsed ? 'px-0' : 'px-4'}`}
        >
          <Plus className="w-4 h-4" />
          {!collapsed && <span>New Campaign</span>}
        </button>
      </div>

      <div className="px-4 flex-1 overflow-y-auto scrollbar-hide space-y-6">
        <div className="space-y-1">
          <button 
            onClick={() => handleFolderSelect("inbox")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all group cursor-pointer ${activeFolder === 'inbox' ? 'bg-foreground/10 text-foreground' : 'text-foreground/40 hover:text-foreground'}`}
          >
            <User className="w-4 h-4" />
            {!collapsed && <span className="font-bold text-[10px] uppercase tracking-widest">My Inbox</span>}
          </button>

          <button 
            onClick={() => handleFolderSelect("favorites")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all group cursor-pointer ${activeFolder === 'favorites' ? 'bg-foreground/10 text-foreground' : 'text-foreground/40 hover:text-foreground'}`}
          >
            <Star className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            {!collapsed && (
              <div className="flex-1 flex items-center justify-between">
                <span className="font-bold text-[10px] uppercase tracking-widest">Favorites</span>
                {favoritesCount > 0 && <span className="text-[8px] bg-foreground text-background px-1.5 py-0.5 rounded-full">{favoritesCount}</span>}
              </div>
            )}
          </button>

          <button 
            onClick={() => handleFolderSelect("archived")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all group cursor-pointer ${activeFolder === 'archived' ? 'bg-foreground/10 text-foreground' : 'text-foreground/40 hover:text-foreground'}`}
          >
            <Archive className="w-4 h-4" />
            {!collapsed && (
              <div className="flex-1 flex items-center justify-between">
                <span className="font-bold text-[10px] uppercase tracking-widest">Archived</span>
                {archivedCount > 0 && <span className="text-[8px] border border-foreground/20 text-foreground/60 px-1.5 py-0.5 rounded-full">{archivedCount}</span>}
              </div>
            )}
          </button>

          <button 
            onClick={() => handleFolderSelect("all")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all group cursor-pointer ${activeFolder === 'all' ? 'bg-foreground/10 text-foreground' : 'text-foreground/40 hover:text-foreground'}`}
          >
            <UsersRound className="w-4 h-4" />
            {!collapsed && <span className="font-bold text-[10px] uppercase tracking-widest">All</span>}
          </button>
        </div>

        <div className="space-y-4">
          {!collapsed && (
            <div className="flex items-center justify-between px-3">
              <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/30">Users</h3>
              <Users className="w-3 h-3 text-foreground/20" />
            </div>
          )}
          <div className="space-y-2">
            {users.map((user) => (
              <div 
                key={user.id} 
                onClick={() => onUserClick?.(user)}
                className={`flex items-center gap-3 p-2 rounded-lg hover:bg-foreground/5 cursor-pointer transition-all group ${collapsed ? 'justify-center' : ''}`}
              >
                <div className="w-8 h-8 rounded-full border border-border overflow-hidden bg-foreground/5 shrink-0">
                  <img src={user.image} alt={user.firstName} className="w-full h-full object-cover grayscale group-hover:grayscale-0" />
                </div>
                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-foreground/80 truncate">{user.firstName} {user.lastName}</p>
                    <p className="text-[8px] text-foreground/40 font-medium">Online</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-foreground/5 transition-colors cursor-pointer"
        >
          {collapsed ? <ChevronRight className="w-4 h-4 text-foreground/40" /> : <ChevronLeft className="w-4 h-4 text-foreground/40" />}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
