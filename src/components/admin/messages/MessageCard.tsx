"use client";

import { Message } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { MessageSquare, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

interface MessageCardProps {
  message: Message;
  selected: boolean;
  onClick: () => void;
}

export default function MessageCard({ message, selected, onClick }: MessageCardProps) {
  const getStatusColor = (status: Message['status']) => {
    switch (status) {
      case 'new': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'read': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'replied': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'archived': return 'bg-neutral-600/20 text-neutral-400 border-neutral-600/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getInitials = () => {
    return `${message.firstName[0]}${message.lastName[0]}`.toUpperCase();
  };

  const isUrgent = message.priority === 'urgent';
  const isNew = message.status === 'new';

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`
        relative p-4 rounded-xl border cursor-pointer transition-all
        ${selected 
          ? 'bg-cyan-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/20' 
          : 'bg-neutral-900/50 border-white/5 hover:border-white/10'
        }
        ${isNew && !selected ? 'border-l-4 border-l-cyan-500' : ''}
      `}
    >
      {/* Urgent indicator */}
      {isUrgent && (
        <div className="absolute top-2 right-2">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <AlertCircle className="w-4 h-4 text-red-400" />
          </motion.div>
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Avatar */}
        <Avatar className="w-10 h-10 border-2 border-white/10">
          <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-sm font-bold">
            {getInitials()}
          </AvatarFallback>
        </Avatar>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="text-white font-semibold text-sm truncate">
              {message.firstName} {message.lastName}
            </h4>
            <Badge className={`${getStatusColor(message.status)} text-[10px] px-2 py-0 h-5`}>
              {message.status}
            </Badge>
          </div>

          <p className="text-gray-400 text-xs mb-2 truncate">{message.email}</p>

          <p className="text-gray-300 text-sm line-clamp-2 mb-2">
            {message.message}
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <MessageSquare className="w-3 h-3" />
            <span>
              {formatDistanceToNow(new Date(message.createdAt), { 
                addSuffix: true,
                locale: fr 
              })}
            </span>
          </div>
        </div>
      </div>

      {/* New message pulse */}
      {isNew && (
        <motion.div
          className="absolute top-4 left-4 w-2 h-2 bg-cyan-400 rounded-full"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}
    </motion.div>
  );
}
