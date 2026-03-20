"use client";

import { useState, useMemo } from "react";
import { Message } from "@/lib/types/admin";
import { mockMessages, mockMessageTemplates, isMockMode } from "@/lib/mockData";
import { getMessages, updateMessage, deleteMessage } from "@/lib/api/messages";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import MessageCard from "@/components/admin/messages/MessageCard";
import MessageDetail from "@/components/admin/messages/MessageDetail";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  MessageSquare,
  Sparkles,
  Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MessagesPage() {
  const useMock = isMockMode();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<'all' | Message['status']>('all');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  // Fetch messages from API or use mock data
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['messages', statusFilter, searchQuery],
    queryFn: () => useMock ? Promise.resolve(mockMessages) : getMessages({ 
      status: statusFilter !== 'all' ? statusFilter : undefined,
      search: searchQuery || undefined 
    }),
    enabled: true,
  });

  // Filter messages (client-side filtering for mock mode)
  const filteredMessages = useMemo(() => {
    let filtered = messages;
    
    if (useMock) {
      filtered = messages.filter(message => {
        const matchesSearch = 
          message.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          message.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          message.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          message.message.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || message.status === statusFilter;
        
        return matchesSearch && matchesStatus;
      });
    }
    
    return filtered.sort((a, b) => {
      // Sort: urgent first, then by date
      if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
      if (a.priority !== 'urgent' && b.priority === 'urgent') return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [messages, searchQuery, statusFilter, useMock]);

  // Stats
  const stats = {
    all: messages.filter(m => m.status !== 'archived').length,
    new: messages.filter(m => m.status === 'new').length,
    read: messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
    archived: messages.filter(m => m.status === 'archived').length,
    urgent: messages.filter(m => m.priority === 'urgent' && m.status !== 'archived').length,
  };

  const handlePriorityChange = async (messageId: string, newPriority: Message['priority']) => {
    try {
      if (!useMock) {
        await updateMessage(messageId, { priority: newPriority });
        queryClient.invalidateQueries({ queryKey: ['messages'] });
      }
      
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(prev => prev ? { 
          ...prev, 
          priority: newPriority
        } : null);
      }
      
      toast({
        title: "Success",
        description: `Message marked as ${newPriority}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update message priority",
        variant: "destructive",
      });
    }
  };

  const handleStatusChange = async (messageId: string, newStatus: Message['status']) => {
    try {
      if (!useMock) {
        await updateMessage(messageId, { status: newStatus });
        queryClient.invalidateQueries({ queryKey: ['messages'] });
      }
      
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(prev => prev ? { 
          ...prev, 
          status: newStatus,
          repliedAt: newStatus === 'replied' ? new Date().toISOString() : prev.repliedAt
        } : null);
      }
      
      toast({
        title: "Success",
        description: "Message status updated",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update message status",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (messageId: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    try {
      if (!useMock) {
        await deleteMessage(messageId);
        queryClient.invalidateQueries({ queryKey: ['messages'] });
      }
      
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(null);
      }
      
      toast({
        title: "Success",
        description: "Message deleted",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete message",
        variant: "destructive",
      });
    }
  };

  const handleSelectMessage = async (message: Message) => {
    setSelectedMessage(message);
    
    // Auto-mark as read when opened
    if (message.status === 'new') {
      handleStatusChange(message.id, 'read');
    }
  };

  return (
    <div className="space-y-4 pb-6 h-[calc(100vh-6rem)]">
      {/* Header - Compact */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-1">
            <MessageSquare className="w-7 h-7 text-cyan-400" />
            <h1 className="text-3xl font-black text-white">Messages</h1>
            {useMock && (
              <span className="px-2.5 py-0.5 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Demo Mode
              </span>
            )}
          </div>
          <p className="text-sm text-gray-400">Manage contact form submissions and reply via WhatsApp</p>
        </div>
      </div>

      {/* Stats Cards - Compact */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-neutral-900/50 border border-white/5 rounded-lg p-3 hover:border-white/10 transition-colors">
          <div className="text-xl font-black text-white mb-0.5">{stats.all}</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Active</div>
        </div>
        <div className="bg-neutral-900/50 border border-cyan-500/20 rounded-lg p-3 hover:border-cyan-500/30 transition-colors">
          <div className="text-xl font-black text-cyan-400 mb-0.5">{stats.new}</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">New</div>
        </div>
        <div className="bg-neutral-900/50 border border-gray-500/20 rounded-lg p-3 hover:border-gray-500/30 transition-colors">
          <div className="text-xl font-black text-gray-400 mb-0.5">{stats.read}</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Read</div>
        </div>
        <div className="bg-neutral-900/50 border border-emerald-500/20 rounded-lg p-3 hover:border-emerald-500/30 transition-colors">
          <div className="text-xl font-black text-emerald-400 mb-0.5">{stats.replied}</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Replied</div>
        </div>
        <div className="bg-neutral-900/50 border border-red-500/20 rounded-lg p-3 hover:border-red-500/30 transition-colors">
          <div className="text-xl font-black text-red-400 mb-0.5">{stats.urgent}</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Urgent</div>
        </div>
        <div className="bg-neutral-900/50 border border-neutral-500/20 rounded-lg p-3 hover:border-neutral-500/30 transition-colors">
          <div className="text-xl font-black text-neutral-400 mb-0.5">{stats.archived}</div>
          <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Archived</div>
        </div>
      </div>

      {/* Search and Filters - Compact */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="Search by name, email, or message content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-neutral-900 border-white/10 text-white placeholder:text-gray-500 h-9 text-sm"
          />
        </div>
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as 'all' | Message['status'])}>
          <TabsList className="bg-neutral-900 border border-white/10 h-9">
            <TabsTrigger value="all" className="data-[state=active]:bg-white/10 text-xs">
              All
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 text-xs">
              New
            </TabsTrigger>
            <TabsTrigger value="read" className="data-[state=active]:bg-gray-500/20 data-[state=active]:text-gray-400 text-xs">
              Read
            </TabsTrigger>
            <TabsTrigger value="replied" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400 text-xs">
              Replied
            </TabsTrigger>
            <TabsTrigger value="archived" className="data-[state=active]:bg-neutral-500/20 data-[state=active]:text-neutral-400 text-xs">
              Archived
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Split View Layout - Increased Height */}
      <div className="grid lg:grid-cols-5 gap-4 h-[calc(100%-12rem)]">
        {/* Left Panel - Messages List */}
        <div className="lg:col-span-2 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
          {filteredMessages.length === 0 ? (
            <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                <Inbox className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">No messages found</h3>
              <p className="text-gray-400 text-xs">Try adjusting your filters or search query</p>
            </div>
          ) : (
            filteredMessages.map((message) => (
              <MessageCard
                key={message.id}
                message={message}
                selected={selectedMessage?.id === message.id}
                onClick={() => handleSelectMessage(message)}
              />
            ))
          )}
        </div>

        {/* Right Panel - Message Detail */}
        <div className="lg:col-span-3 bg-neutral-900/50 border border-white/5 rounded-xl overflow-hidden">
          <AnimatePresence mode="wait">
            {selectedMessage ? (
              <MessageDetail
                key={selectedMessage.id}
                message={selectedMessage}
                templates={mockMessageTemplates}
                onStatusChange={(status) => handleStatusChange(selectedMessage.id, status)}
                onPriorityChange={(priority) => handlePriorityChange(selectedMessage.id, priority)}
                onDelete={() => handleDelete(selectedMessage.id)}
              />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                    <MessageSquare className="w-8 h-8 text-gray-600" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Select a message</h3>
                  <p className="text-sm text-gray-400">Choose a message from the list to view details and reply</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
