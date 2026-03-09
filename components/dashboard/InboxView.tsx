"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Send, Info, ChevronRight, ChevronLeft,
  ListFilter, Trash2, Star, Archive, Paperclip, Smile, ArrowLeft, X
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
  const [mobileView, setMobileView] = useState<"list" | "chat" | "details">("list");
  const [isMobile, setIsMobile] = useState(false);
  
  const emojiRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setShowList(true);
        setShowDetails(window.innerWidth >= 1280);
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (selectedUser) {
      setMessages([
        { id: 1, body: `Hello! This is ${selectedUser.firstName} from ${selectedUser.company.department}.`, isMe: false, time: "10:30 AM" },
        { id: 2, body: "I was looking at the recent campaign performance. The numbers look promising!", isMe: false, time: "10:31 AM" },
        { id: 3, body: "That's great to hear! We've been optimizing the outreach sequences.", isMe: true, time: "10:35 AM" },
        { id: 4, body: "When can we expect the full report for this quarter?", isMe: false, time: "10:40 AM" },
      ]);
      if (isMobile && mobileView === "list") setMobileView("chat");
    } else {
      setMessages([]);
      if (isMobile) setMobileView("list");
    }
  }, [selectedUser, isMobile]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
    <div className="flex h-full min-h-[500px] border border-border rounded-2xl md:rounded-3xl overflow-hidden bg-background relative font-sans">
      
      {/* 1. Conversations List */}
      {(!isMobile || (isMobile && mobileView === "list")) && (
        <motion.div 
          initial={isMobile ? { opacity: 0, x: -20 } : { width: 0, opacity: 0 }} 
          animate={isMobile ? { opacity: 1, x: 0 } : { width: showList ? 320 : 0, opacity: showList ? 1 : 0 }} 
          className={`${isMobile ? 'w-full' : 'border-r border-border'} flex flex-col bg-card shrink-0 overflow-hidden relative z-10`}
        >
          <div className="p-4 md:p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-black text-[10px] md:text-xs uppercase tracking-widest truncate">{currentFolderName}</h2>
            <div className="flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-foreground/40 cursor-pointer hover:text-foreground" />
              {!isMobile && (
                <button onClick={() => setShowList(false)} className="p-1 hover:bg-foreground/5 rounded-md cursor-pointer">
                  <ChevronLeft className="w-4 h-4 text-foreground/40" />
                </button>
              )}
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
                className="w-full bg-foreground/5 border border-border rounded-xl pl-9 pr-4 py-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest outline-none focus:border-foreground/20"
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
                  onClick={() => {
                    setSelectedUser(user);
                    if (isMobile) setMobileView("chat");
                  }}
                  className={`p-4 border-b border-border/50 cursor-pointer transition-all hover:bg-foreground/5 flex items-center gap-3 ${selectedUser?.id === user.id ? 'bg-foreground/5 border-l-2 border-l-foreground' : ''}`}
                >
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-border overflow-hidden bg-background shrink-0">
                    <img src={user.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] md:text-[11px] font-black uppercase tracking-tight truncate">{user.firstName} {user.lastName}</span>
                      <span className="text-[8px] font-bold text-foreground/30 whitespace-nowrap">12:45 PM</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-[9px] md:text-[10px] text-foreground/40 truncate font-medium flex-1">Click to view...</p>
                      {user.isFavorite && <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}

      {/* Expand List Button (Desktop) */}
      {!showList && !isMobile && (
        <button 
          onClick={() => setShowList(true)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-foreground text-background rounded-full shadow-xl hover:scale-110 transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* 2. Chat Section */}
      {(!isMobile || (isMobile && mobileView === "chat")) && (
        <div className={`flex-1 flex flex-col min-w-0 bg-background/30 relative z-0`}>
          {selectedUser ? (
            <>
              <div className="p-4 md:p-6 border-b border-border flex items-center justify-between bg-card">
                <div className="flex items-center gap-2 md:gap-3 min-w-0">
                  {isMobile && (
                    <button onClick={() => {
                      setMobileView("list");
                      setSelectedUser(null);
                    }} className="p-2 -ml-2 text-foreground/60 hover:text-foreground">
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                  )}
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-border overflow-hidden bg-background shrink-0">
                    <img src={selectedUser.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[10px] md:text-xs font-black uppercase tracking-widest truncate">{selectedUser.firstName} {selectedUser.lastName}</h3>
                    <p className="text-[7px] md:text-[8px] font-black text-emerald-500 uppercase tracking-widest">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 md:gap-4">
                  <button 
                    onClick={() => onToggleFavorite(selectedUser.id)}
                    className={`p-1.5 md:p-2 transition-all cursor-pointer rounded-lg hover:bg-foreground/5 ${selectedUser.isFavorite ? 'text-yellow-400' : 'text-foreground/40'}`}
                  >
                    <Star className={`w-3.5 h-3.5 md:w-4 md:h-4 ${selectedUser.isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={() => selectedUser.isArchived ? onUnarchive(selectedUser.id) : onArchive(selectedUser.id)}
                    className={`p-1.5 md:p-2 transition-all cursor-pointer rounded-lg hover:bg-foreground/5 ${selectedUser.isArchived ? 'text-foreground' : 'text-foreground/40'}`}
                    title={selectedUser.isArchived ? "Unarchive" : "Archive"}
                  >
                    <Archive className={`w-3.5 h-3.5 md:w-4 md:h-4 ${selectedUser.isArchived ? 'fill-foreground/10' : ''}`} />
                  </button>
                  <button 
                    onClick={() => onDelete(selectedUser.id)}
                    className="p-1.5 md:p-2 text-foreground/40 hover:text-red-500 cursor-pointer rounded-lg hover:bg-red-500/10 transition-all"
                    title="Delete Conversation"
                  >
                    <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                  <div className="h-4 w-[1px] bg-border mx-0.5 md:mx-1" />
                  <button 
                    onClick={() => {
                      if (isMobile) setMobileView("details");
                      else setShowDetails(!showDetails);
                    }}
                    className={`p-1.5 md:p-2 transition-all cursor-pointer rounded-lg ${showDetails && !isMobile ? 'bg-foreground text-background' : 'text-foreground/40 hover:text-foreground'}`}
                  >
                    <Info className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 scrollbar-hide">
                <AnimatePresence>
                  {messages.map((msg) => (
                    <motion.div 
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] md:max-w-[70%] p-4 md:p-5 rounded-xl md:rounded-2xl text-[12px] md:text-[13px] font-medium leading-relaxed shadow-sm ${msg.isMe ? 'bg-foreground text-background rounded-tr-none' : 'bg-card border border-border rounded-tl-none text-foreground'}`}>
                        {msg.body}
                        <div className={`text-[8px] md:text-[9px] mt-2 md:mt-3 font-black uppercase tracking-widest opacity-40`}>{msg.time}</div>
                      </div>
                    </motion.div>
                  ))}
                  <div ref={chatEndRef} />
                </AnimatePresence>
              </div>

              <div className="p-4 md:p-6 border-t border-border bg-card">
                {/* Attachment Preview */}
                <AnimatePresence>
                  {attachments.length > 0 && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="flex flex-wrap gap-2 mb-3 md:mb-4 overflow-hidden"
                    >
                      {attachments.map((file, i) => (
                        <div key={i} className="flex items-center gap-2 bg-foreground/5 border border-border px-2 md:px-3 py-1 md:py-1.5 rounded-lg">
                          <span className="text-[9px] md:text-[10px] font-bold truncate max-w-[80px] md:max-w-[120px]">{file.name}</span>
                          <button onClick={() => removeAttachment(i)} className="text-foreground/40 hover:text-red-500 cursor-pointer">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

              <div className="flex items-center gap-1 sm:gap-2 md:gap-3 bg-background border border-border rounded-xl md:rounded-2xl p-1 md:p-1.5 focus-within:border-foreground/20 transition-all shadow-inner relative overflow-hidden">
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" multiple />
                <button onClick={handleFileClick} className="p-1 sm:p-1.5 text-foreground/30 hover:text-foreground cursor-pointer transition-colors shrink-0">
                  <Paperclip className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Message..." 
                  className="flex-1 min-w-0 bg-transparent outline-none text-[11px] md:text-[13px] font-medium py-2 md:py-3 px-1"
                />
                
                <div className="relative shrink-0 flex items-center" ref={emojiRef}>
                  <button onClick={() => setShowShowEmojis(!showEmojis)} className="p-1 sm:p-1.5 text-foreground/30 hover:text-foreground cursor-pointer">
                    <Smile className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <AnimatePresence>
                    {showEmojis && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: -20 }} animate={{ opacity: 1, scale: 1, y: -10 }} exit={{ opacity: 0, scale: 0.9, y: -20 }}
                        className="absolute bottom-full right-0 mb-4 w-48 sm:w-64 h-56 md:h-64 bg-card border border-border rounded-2xl shadow-2xl p-2 md:p-4 overflow-y-auto grid grid-cols-5 md:grid-cols-6 gap-1 md:gap-2 scrollbar-hide z-50"
                      >
                        {EMOJIS.map(e => (
                          <button key={e} onClick={() => addEmoji(e)} className="text-base md:text-lg hover:bg-foreground/5 p-1 rounded-lg transition-colors cursor-pointer">{e}</button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button 
                  onClick={handleSendMessage}
                  className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-foreground text-background rounded-lg md:rounded-xl hover:opacity-90 transition-all cursor-pointer shadow-lg shrink-0"
                >
                  <Send className="w-3 h-3 md:w-4 md:h-4" />
                </button>
              </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-foreground/10 font-black uppercase tracking-widest text-[10px] md:text-xs">
              No conversation selected
            </div>
          )}
        </div>
      )}

      {/* 3. Details Section */}
      {(!isMobile || (isMobile && mobileView === "details")) && selectedUser && (
        <motion.div 
          initial={isMobile ? { opacity: 0, x: 20 } : { width: 0, opacity: 0 }} 
          animate={isMobile ? { opacity: 1, x: 0 } : { width: showDetails ? 320 : 0, opacity: showDetails ? 1 : 0 }} 
          className={`${isMobile ? 'w-full' : 'border-l border-border'} bg-card flex flex-col overflow-hidden shrink-0 relative z-10`}
        >
          <div className="p-4 md:p-6 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isMobile && (
                <button onClick={() => setMobileView("chat")} className="p-2 -ml-2 text-foreground/60 hover:text-foreground">
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <h3 className="font-black text-[10px] md:text-xs uppercase tracking-widest">Details</h3>
            </div>
            {!isMobile && (
              <button onClick={() => setShowDetails(false)} className="p-1 hover:bg-foreground/5 rounded-md cursor-pointer">
                <ChevronRight className="w-4 h-4 text-foreground/40" />
              </button>
            )}
          </div>
          
          <div className="p-6 md:p-8 flex flex-col items-center text-center border-b border-border">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-border p-1 mb-4">
              <img src={selectedUser.image} alt="" className="w-full h-full rounded-full object-cover bg-background" />
            </div>
            <h2 className="text-[10px] md:text-xs font-black uppercase tracking-widest mb-1">{selectedUser.firstName} {selectedUser.lastName}</h2>
            <p className="text-[8px] md:text-[9px] font-bold text-foreground/40 uppercase tracking-widest mb-4">{selectedUser.company.title}</p>
            <button className="w-full py-2 bg-foreground text-background text-[8px] md:text-[9px] font-black uppercase tracking-widest rounded-lg hover:opacity-90 cursor-pointer transition-all">Profile</button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 md:space-y-8 scrollbar-hide">
            <div className="space-y-4">
              <h4 className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-foreground/20">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[9px] md:text-[10px] font-bold text-foreground/40 uppercase whitespace-nowrap">Email</span>
                  <span className="text-[9px] md:text-[10px] font-black truncate">{selectedUser.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] md:text-[10px] font-bold text-foreground/40 uppercase whitespace-nowrap">Phone</span>
                  <span className="text-[9px] md:text-[10px] font-black">{selectedUser.phone}</span>
                </div>
              </div>
            </div>
            {isMobile && (
              <button 
                onClick={() => {
                  onDelete(selectedUser.id);
                  setMobileView("list");
                }}
                className="w-full py-3 border border-red-500/20 text-red-500 text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-red-500/5"
              >
                Delete Conversation
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default InboxView;
