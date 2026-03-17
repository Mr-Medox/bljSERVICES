"use client";

import { Message, MessageTemplate } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Mail,
  Phone,
  Calendar,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Archive,
  Trash2,
  Eye,
  EyeOff
} from "lucide-react";
import WhatsAppReplySection from "./WhatsAppReplySection";

interface MessageDetailProps {
  message: Message;
  templates: MessageTemplate[];
  onStatusChange: (status: Message['status']) => void;
  onDelete: () => void;
}

export default function MessageDetail({ 
  message, 
  templates,
  onStatusChange,
  onDelete 
}: MessageDetailProps) {
  const getInitials = () => {
    return `${message.firstName[0]}${message.lastName[0]}`.toUpperCase();
  };

  const getStatusColor = (status: Message['status']) => {
    switch (status) {
      case 'new': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'read': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'replied': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'archived': return 'bg-neutral-600/20 text-neutral-400 border-neutral-600/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const isUrgent = message.priority === 'urgent';

  return (
    <div className="h-full flex flex-col bg-neutral-900/30 backdrop-blur-sm border-l border-white/5">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16 border-2 border-white/10">
            <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-xl font-bold">
              {getInitials()}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-2xl font-black text-white">
                {message.firstName} {message.lastName}
              </h2>
              {isUrgent && (
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Urgent
                </Badge>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${message.email}`} className="hover:text-cyan-400 transition-colors">
                  {message.email}
                </a>
              </div>
              {message.phone && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${message.phone}`} className="hover:text-cyan-400 transition-colors">
                    {message.phone}
                  </a>
                </div>
              )}
            </div>
          </div>

          <Badge className={getStatusColor(message.status)}>
            {message.status}
          </Badge>
        </div>
      </div>

      {/* Message Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Message */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Message</h3>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 rounded-xl p-4">
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
              {message.message}
            </p>
          </div>
        </div>

        {/* Metadata */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
            Informations
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-gray-400">Reçu le</span>
              <span className="text-white font-medium">
                {format(new Date(message.createdAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
              </span>
            </div>
            {message.readAt && (
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-gray-400">Lu le</span>
                <span className="text-white font-medium">
                  {format(new Date(message.readAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                </span>
              </div>
            )}
            {message.repliedAt && (
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-gray-400">Répondu le</span>
                <span className="text-white font-medium">
                  {format(new Date(message.repliedAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                </span>
              </div>
            )}
          </div>
        </div>

        <Separator className="bg-white/5" />

        {/* WhatsApp Reply Section */}
        <WhatsAppReplySection 
          message={message}
          templates={templates}
          onReplySent={() => onStatusChange('replied')}
        />
      </div>

      {/* Actions Footer */}
      <div className="p-6 border-t border-white/5 bg-neutral-900/50">
        <div className="flex items-center gap-2">
          {message.status === 'new' && (
            <Button
              onClick={() => onStatusChange('read')}
              className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10"
            >
              <Eye className="w-4 h-4 mr-2" />
              Marquer comme lu
            </Button>
          )}
          {message.status === 'read' && (
            <Button
              onClick={() => onStatusChange('new')}
              variant="outline"
              className="flex-1 border-white/10 text-white hover:bg-white/5"
            >
              <EyeOff className="w-4 h-4 mr-2" />
              Marquer non lu
            </Button>
          )}
          {message.status !== 'archived' && (
            <Button
              onClick={() => onStatusChange('archived')}
              variant="outline"
              className="flex-1 border-white/10 text-white hover:bg-white/5"
            >
              <Archive className="w-4 h-4 mr-2" />
              Archiver
            </Button>
          )}
          <Button
            onClick={() => onDelete()}
            variant="outline"
            className="border-red-500/20 text-red-400 hover:bg-red-500/10"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
