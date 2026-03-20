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
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Archive,
  Trash2,
  Eye,
  EyeOff,
  RotateCcw
} from "lucide-react";
import WhatsAppReplySection from "./WhatsAppReplySection";

interface MessageDetailProps {
  message: Message;
  templates: MessageTemplate[];
  onStatusChange: (status: Message['status']) => void;
  onPriorityChange: (priority: Message['priority']) => void;
  onDelete: () => void;
}

export default function MessageDetail({ 
  message, 
  templates,
  onStatusChange,
  onPriorityChange,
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
      {/* Header - Compact */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-start gap-3">
          <Avatar className="w-12 h-12 border-2 border-white/10">
            <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-lg font-bold">
              {getInitials()}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-black text-white">
                {message.firstName} {message.lastName}
              </h2>
              {isUrgent && (
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Urgent
                </Badge>
              )}
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <Mail className="w-3 h-3" />
                <a href={`mailto:${message.email}`} className="hover:text-cyan-400 transition-colors">
                  {message.email}
                </a>
              </div>
              {message.phone && (
                <div className="flex items-center gap-2 text-gray-400 text-xs">
                  <Phone className="w-3 h-3" />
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
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Message */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Message</h3>
          </div>
          <div className="bg-neutral-900/50 border border-white/5 rounded-lg p-3">
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
              {message.message}
            </p>
          </div>
        </div>

        {/* Metadata */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
            Informations
          </h3>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-gray-400">Reçu le</span>
              <span className="text-white font-medium">
                {format(new Date(message.createdAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
              </span>
            </div>
            {message.readAt && (
              <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                <span className="text-gray-400">Lu le</span>
                <span className="text-white font-medium">
                  {format(new Date(message.readAt), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                </span>
              </div>
            )}
            {message.repliedAt && (
              <div className="flex items-center justify-between py-1.5 border-b border-white/5">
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

      {/* Actions Footer - Compact */}
      <div className="p-4 border-t border-white/5 bg-neutral-900/50">
        <div className="flex flex-col gap-2">
          {/* Priority Toggle */}
          <div className="flex items-center gap-2">
            {message.priority === 'normal' ? (
              <Button
                onClick={() => onPriorityChange('urgent')}
                variant="outline"
                size="sm"
                className="flex-1 border-red-500/20 text-red-400 hover:bg-red-500/10 h-8 text-xs"
              >
                <AlertCircle className="w-3 h-3 mr-1.5" />
                Marquer comme urgent
              </Button>
            ) : (
              <Button
                onClick={() => onPriorityChange('normal')}
                variant="outline"
                size="sm"
                className="flex-1 border-white/10 text-white hover:bg-white/5 h-8 text-xs"
              >
                <CheckCircle2 className="w-3 h-3 mr-1.5" />
                Marquer comme normal
              </Button>
            )}
          </div>

          {/* Status Actions */}
          <div className="flex items-center gap-2">
            {message.status === 'new' && (
              <Button
                onClick={() => onStatusChange('read')}
                size="sm"
                className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 h-8 text-xs"
              >
                <Eye className="w-3 h-3 mr-1.5" />
                Marquer comme lu
              </Button>
            )}
            {message.status === 'read' && (
              <Button
                onClick={() => onStatusChange('new')}
                variant="outline"
                size="sm"
                className="flex-1 border-white/10 text-white hover:bg-white/5 h-8 text-xs"
              >
                <EyeOff className="w-3 h-3 mr-1.5" />
                Marquer non lu
              </Button>
            )}
            {message.status === 'archived' ? (
              <Button
                onClick={() => onStatusChange('read')}
                variant="outline"
                size="sm"
                className="flex-1 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 h-8 text-xs"
              >
                <RotateCcw className="w-3 h-3 mr-1.5" />
                Restaurer
              </Button>
            ) : (
              <Button
                onClick={() => onStatusChange('archived')}
                variant="outline"
                size="sm"
                className="flex-1 border-white/10 text-white hover:bg-white/5 h-8 text-xs"
              >
                <Archive className="w-3 h-3 mr-1.5" />
                Archiver
              </Button>
            )}
            <Button
              onClick={() => onDelete()}
              variant="outline"
              size="sm"
              className="border-red-500/20 text-red-400 hover:bg-red-500/10 h-8 px-2"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
