"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import InboxView from "./InboxView";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  company: {
    title: string;
    department: string;
  };
  phone: string;
  isFavorite?: boolean;
  isArchived?: boolean;
}

const DashboardLayout = ({ onBack }: { onBack?: () => void }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [conversations, setConversations] = useState<User[]>([]);
  const [activeFolder, setActiveFolder] = useState<"inbox" | "favorites" | "archived" | "unassigned" | "all">("inbox");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetch("https://dummyjson.com/users?limit=15")
      .then(res => res.json())
      .then(data => {
        const enrichedUsers = data.users.map((u: any) => ({ ...u, isFavorite: false, isArchived: false }));
        setConversations(enrichedUsers);
        setSelectedUser(enrichedUsers[0]);
        setIsLoaded(true);
      });
  }, []);

  const toggleFavorite = (id: number) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, isFavorite: !c.isFavorite } : c));
    if (selectedUser?.id === id) {
      setSelectedUser(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
    }
  };

  const archiveConversation = (id: number) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, isArchived: true } : c));
    if (selectedUser?.id === id) setSelectedUser(null);
  };

  const unarchiveConversation = (id: number) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, isArchived: false } : c));
    if (activeFolder === "archived" && selectedUser?.id === id) setSelectedUser(null);
  };

  const deleteConversation = (id: number) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    if (selectedUser?.id === id) setSelectedUser(null);
  };

  const addNewConversation = () => {
    const newId = conversations.length + 100;
    const newUser: User = {
      id: newId,
      firstName: "New",
      lastName: `Client ${newId}`,
      email: `client${newId}@example.com`,
      image: `https://i.pravatar.cc/150?u=${newId}`,
      company: { title: "Lead", department: "Inbound" },
      phone: "+1 (555) 000-0000",
      isFavorite: false,
      isArchived: false
    };
    setConversations([newUser, ...conversations]);
    setSelectedUser(newUser);
    setActiveFolder("inbox");
  };

  const filteredConversations = conversations.filter(c => {
    if (activeFolder === "favorites") return c.isFavorite && !c.isArchived;
    if (activeFolder === "archived") return c.isArchived;
    if (activeFolder === "inbox") return !c.isArchived;
    if (activeFolder === "all") return true;
    return true;
  });

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden relative">
      <div className="hidden lg:block">
        <Sidebar 
          activeFolder={activeFolder} 
          setActiveFolder={setActiveFolder} 
          favoritesCount={conversations.filter(c => c.isFavorite && !c.isArchived).length}
          archivedCount={conversations.filter(c => c.isArchived).length}
          onNewCampaign={addNewConversation}
          onUserClick={(user) => {
            setSelectedUser(user as any);
            setActiveFolder("all");
          }}
        />
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 z-[70] lg:hidden"
            >
              <Sidebar 
                activeFolder={activeFolder} 
                setActiveFolder={setActiveFolder}
                favoritesCount={conversations.filter(c => c.isFavorite && !c.isArchived).length}
                archivedCount={conversations.filter(c => c.isArchived).length}
                onSelect={() => setIsMobileMenuOpen(false)} 
                onNewCampaign={() => {
                  addNewConversation();
                  setIsMobileMenuOpen(false);
                }}
                onUserClick={(user) => {
                  setSelectedUser(user as any);
                  setActiveFolder("all");
                  setIsMobileMenuOpen(false);
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0 h-full">
        <TopBar onToggleMenu={() => setIsMobileMenuOpen(true)} onBack={onBack} />
        
        <main className="flex-1 relative p-3 md:p-6 overflow-hidden">
          {!isLoaded ? (
            <SkeletonLoader />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="h-full"
            >
              <InboxView 
                conversations={filteredConversations}
                selectedUser={selectedUser}
                setSelectedUser={setSelectedUser}
                onToggleFavorite={toggleFavorite}
                onArchive={archiveConversation}
                onUnarchive={unarchiveConversation}
                onDelete={deleteConversation}
                folderName={activeFolder}
              />
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

const SkeletonLoader = () => (
  <div className="h-full space-y-6 animate-pulse">
    <div className="h-8 w-40 bg-foreground/5 rounded-lg" />
    <div className="flex gap-6 h-[calc(100%-60px)]">
      <div className="hidden md:block w-72 bg-foreground/5 rounded-3xl" />
      <div className="flex-1 bg-foreground/5 rounded-3xl" />
      <div className="hidden xl:block w-72 bg-foreground/5 rounded-3xl" />
    </div>
  </div>
);

export default DashboardLayout;
