"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Send, MoreHorizontal, Info, ChevronRight, ChevronLeft,
  ListFilter, Trash2, Star, Archive, Paperclip, Smile, Reply 
} from "lucide-react";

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

interface Message {
  id: number;
  body: string;
  isMe: boolean;
  time: string;
}

const EMOJIS = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🤩", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮", "😲", "🥱", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠️", "👽", "👾", "🤖", "🎃", "😺", "😸", "😻", "😼", "😽", "🙀", "😿", "😾"];

const InboxView = ({ 
  conversations, 
  selectedUser, 
  setSelectedUser, 
  onToggleFavorite, 
  onArchive, 
  onUnarchive,
  onDelete,
  folderName
}: { 
  conversations: User[], 
  selectedUser: User | null, 
  setSelectedUser: (u: User | null) => void,
  onToggleFavorite: (id: number) => void,
  onArchive: (id: number) => void,
  onUnarchive: (id: number) => void,
  onDelete: (id: number) => void,
  folderName: string
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [showDetails, setShowDetails] = useState(true);
  const [showList, setShowList] = useState(true);
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showEmojis, setShowShowEmojis] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const emojiRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedUser) {
      setMessages([
        { id: 1, body: `Hello! This is ${selectedUser.firstName} from ${selectedUser.company.department}.`, isMe: false, time: "10:30 AM" },
        { id: 2, body: "I was looking at the recent campaign performance. The numbers look promising!", isMe: false, time: "10:31 AM" },
        { id: 3, body: "That's great to hear! We've been optimizing the outreach sequences.", isMe: true, time: "10:35 AM" },
        { id: 4, body: "When can we expect the full report for this quarter?", isMe: false, time: "10:40 AM" },
      ]);
    } else {
      setMessages([]);
    }
  }, [selectedUser]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiRef.current && !emojiRef.current.contains(event.target as Node)) {
        setShowShowEmojis(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSendMessage = () => {
    if (!inputText.trim() && attachments.length === 0) return;
    
    let displayBody = inputText;
    if (attachments.length > 0) {
      const fileNames = attachments.map(f => f.name).join(", ");
      displayBody += `\n📎 ${fileNames}`;
    }

    const newMsg = {
      id: messages.length + 1,
      body: displayBody,
      isMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMsg]);
    setInputText("");
    setAttachments([]);
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const addEmoji = (emoji: string) => {
    setInputText(prev => prev + emoji);
    setShowShowEmojis(false);
  };

  const currentFolderName = folderName === 'inbox' ? 'My Inbox' : folderName.charAt(0).toUpperCase() + folderName.slice(1);

  const filteredList = conversations.filter(user => 
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-120px)] border border-border rounded-3xl overflow-hidden bg-background relative font-sans">
      {/* 1. Conversations List (Minimizable) */}
      <AnimatePresence>
        {showList && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }} 
            animate={{ width: 320, opacity: 1 }} 
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-border flex flex-col bg-card shrink-0 overflow-hidden"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="font-black text-xs uppercase tracking-widest truncate">{selectedUser?.firstName || currentFolderName}</h2>
              <div className="flex items-center gap-2">
                <ListFilter className="w-4 h-4 text-foreground/40 cursor-pointer hover:text-foreground" />
                <button onClick={() => setShowList(false)} className="p-1 hover:bg-foreground/5 rounded-md cursor-pointer">
                  <ChevronLeft className="w-4 h-4 text-foreground/40" />
                </button>
              </div>
            </div>
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-foreground/30" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search" 
                  className="w-full bg-foreground/5 border border-border rounded-xl pl-9 pr-4 py-2 text-[10px] font-bold uppercase tracking-widest outline-none focus:border-foreground/20"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              {filteredList.length === 0 ? (
                <div className="p-12 text-center text-foreground/20 font-black uppercase tracking-widest text-[10px]">
                  {searchQuery ? `No results for "${searchQuery}"` : "Empty"}
                </div>
              ) : (
                filteredList.map(user => (
                  <div 
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className={`p-4 border-b border-border/50 cursor-pointer transition-all hover:bg-foreground/5 flex items-center gap-3 ${selectedUser?.id === user.id ? 'bg-foreground/5 border-l-2 border-l-foreground' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-full border border-border overflow-hidden bg-background shrink-0">
                      <img src={user.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-[11px] font-black uppercase tracking-tight truncate">{user.firstName} {user.lastName}</span>
                        <span className="text-[8px] font-bold text-foreground/30">12:45 PM</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-[10px] text-foreground/40 truncate font-medium flex-1">Click to view...</p>
                        {user.isFavorite && <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showList && (
        <button 
          onClick={() => setShowList(true)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-foreground text-background rounded-full shadow-xl hover:scale-110 transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* 2. Chat Section */}
      <div className="flex-1 flex flex-col min-w-0 bg-background/30 relative">
        {selectedUser ? (
          <>
            <div className="p-6 border-b border-border flex items-center justify-between bg-card">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-border overflow-hidden bg-background">
                  <img src={selectedUser.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest">{selectedUser.firstName} {selectedUser.lastName}</h3>
                  <p className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => onToggleFavorite(selectedUser.id)}
                  className={`p-2 transition-all cursor-pointer rounded-lg hover:bg-foreground/5 ${selectedUser.isFavorite ? 'text-yellow-400' : 'text-foreground/40'}`}
                >
                  <Star className={`w-4 h-4 ${selectedUser.isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button 
                  onClick={() => selectedUser.isArchived ? onUnarchive(selectedUser.id) : onArchive(selectedUser.id)}
                  className={`p-2 transition-all cursor-pointer rounded-lg hover:bg-foreground/5 ${selectedUser.isArchived ? 'text-foreground' : 'text-foreground/40'}`}
                  title={selectedUser.isArchived ? "Unarchive" : "Archive"}
                >
                  <Archive className={`w-4 h-4 ${selectedUser.isArchived ? 'fill-foreground/10' : ''}`} />
                </button>
                <button 
                  onClick={() => onDelete(selectedUser.id)}
                  className="p-2 text-foreground/40 hover:text-red-500 cursor-pointer rounded-lg hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="h-4 w-[1px] bg-border mx-1" />
                <button 
                  onClick={() => setShowDetails(!showDetails)}
                  className={`p-2 transition-all cursor-pointer rounded-lg ${showDetails ? 'bg-foreground text-background' : 'text-foreground/40 hover:text-foreground'}`}
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] p-5 rounded-2xl text-[13px] font-medium leading-relaxed shadow-sm ${msg.isMe ? 'bg-foreground text-background rounded-tr-none' : 'bg-card border border-border rounded-tl-none text-foreground'}`}>
                      {msg.body}
                      <div className={`text-[9px] mt-3 font-black uppercase tracking-widest opacity-40`}>{msg.time}</div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="p-6 border-t border-border bg-card">
              {/* Attachment Preview */}
              <AnimatePresence>
                {attachments.length > 0 && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="flex flex-wrap gap-2 mb-4 overflow-hidden"
                  >
                    {attachments.map((file, i) => (
                      <div key={i} className="flex items-center gap-2 bg-foreground/5 border border-border px-3 py-1.5 rounded-lg">
                        <span className="text-[10px] font-bold truncate max-w-[100px]">{file.name}</span>
                        <button onClick={() => removeAttachment(i)} className="text-foreground/40 hover:text-red-500 cursor-pointer">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center gap-4 bg-background border border-border rounded-2xl p-2 px-4 focus-within:border-foreground/20 transition-all shadow-inner relative">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  multiple 
                />
                <button 
                  onClick={handleFileClick}
                  className="p-2 text-foreground/30 hover:text-foreground cursor-pointer transition-colors"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..." 
                  className="flex-1 bg-transparent outline-none text-[13px] font-medium py-3"
                />
                
                <div className="relative" ref={emojiRef}>
                  <button 
                    onClick={() => setShowShowEmojis(!showEmojis)}
                    className="p-2 text-foreground/30 hover:text-foreground cursor-pointer"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                  <AnimatePresence>
                    {showEmojis && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: -20 }} animate={{ opacity: 1, scale: 1, y: -10 }} exit={{ opacity: 0, scale: 0.9, y: -20 }}
                        className="absolute bottom-full right-0 mb-4 w-64 h-64 bg-card border border-border rounded-2xl shadow-2xl p-4 overflow-y-auto grid grid-cols-6 gap-2 scrollbar-hide z-50"
                      >
                        {EMOJIS.map(e => (
                          <button key={e} onClick={() => addEmoji(e)} className="text-lg hover:bg-foreground/5 p-1 rounded-lg transition-colors cursor-pointer">{e}</button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button 
                  onClick={handleSendMessage}
                  className="p-3 bg-foreground text-background rounded-xl hover:opacity-90 transition-all cursor-pointer shadow-lg"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-foreground/10 font-black uppercase tracking-widest text-xs">
            No conversation selected
          </div>
        )}
      </div>

      {/* 3. Details Section (Minimizable) */}
      <AnimatePresence>
        {showDetails && selectedUser && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }} animate={{ width: 320, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
            className="border-l border-border bg-card flex flex-col overflow-hidden shrink-0"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="font-black text-xs uppercase tracking-widest">Details</h3>
              <button onClick={() => setShowDetails(false)} className="p-1 hover:bg-foreground/5 rounded-md cursor-pointer">
                <ChevronRight className="w-4 h-4 text-foreground/40" />
              </button>
            </div>
            
            <div className="p-8 flex flex-col items-center text-center border-b border-border">
              <div className="w-20 h-20 rounded-full border border-border p-1 mb-4">
                <img src={selectedUser.image} alt="" className="w-full h-full rounded-full object-cover bg-background" />
              </div>
              <h2 className="text-xs font-black uppercase tracking-widest mb-1">{selectedUser.firstName} {selectedUser.lastName}</h2>
              <p className="text-[9px] font-bold text-foreground/40 uppercase tracking-widest mb-4">{selectedUser.company.title}</p>
              <button className="w-full py-2 bg-foreground text-background text-[9px] font-black uppercase tracking-widest rounded-lg hover:opacity-90 cursor-pointer transition-all">Profile</button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
              <div className="space-y-4">
                <h4 className="text-[9px] font-black uppercase tracking-widest text-foreground/20">Contact</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-foreground/40 uppercase">Email</span>
                    <span className="text-[10px] font-black truncate max-w-[140px]">{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-foreground/40 uppercase">Phone</span>
                    <span className="text-[10px] font-black">{selectedUser.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InboxView;
