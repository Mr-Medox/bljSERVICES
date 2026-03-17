"use client";

import { useState } from "react";
import { Message, MessageTemplate } from "@/lib/types/admin";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageCircle, Send, Sparkles } from "lucide-react";

interface WhatsAppReplySectionProps {
  message: Message;
  templates: MessageTemplate[];
  onReplySent: () => void;
}

export default function WhatsAppReplySection({ 
  message, 
  templates,
  onReplySent 
}: WhatsAppReplySectionProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [customMessage, setCustomMessage] = useState<string>("");

  const applyTemplate = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      let content = template.content;
      // Replace variables
      content = content.replace('{firstName}', message.firstName);
      content = content.replace('{lastName}', message.lastName);
      // Add placeholders for other variables
      content = content.replace('{date}', '[DATE]');
      content = content.replace('{time}', '[TIME]');
      setCustomMessage(content);
    }
  };

  const handleTemplateChange = (value: string | null) => {
    if (!value) return;
    setSelectedTemplate(value);
    applyTemplate(value);
  };

  const handleSendWhatsApp = () => {
    if (!message.phone) {
      alert('Aucun numéro de téléphone disponible pour ce contact.');
      return;
    }

    const messageText = customMessage || `Bonjour ${message.firstName},\n\nMerci pour votre message. Nous avons bien reçu votre demande.\n\nCordialement,\nL'équipe BLJ Services`;
    
    // Clean phone number (remove spaces, dashes, etc.)
    const cleanPhone = message.phone.replace(/[\s\-\(\)]/g, '');
    
    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank');
    
    // Mark as replied
    onReplySent();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-3">
        <MessageCircle className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-bold text-white">Répondre via WhatsApp</h3>
      </div>

      {/* Template Selector */}
      <div>
        <label className="text-sm font-medium text-gray-400 mb-2 block">
          Choisir un modèle
        </label>
        <Select value={selectedTemplate} onValueChange={handleTemplateChange}>
          <SelectTrigger className="bg-neutral-900 border-white/10 text-white">
            <SelectValue placeholder="Sélectionner un modèle..." />
          </SelectTrigger>
          <SelectContent className="bg-neutral-900 border-white/10">
            {templates.map((template) => (
              <SelectItem 
                key={template.id} 
                value={template.id}
                className="text-white hover:bg-white/5"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  {template.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Message Preview/Editor */}
      <div>
        <label className="text-sm font-medium text-gray-400 mb-2 block">
          Message
        </label>
        <Textarea
          value={customMessage}
          onChange={(e) => setCustomMessage(e.target.value)}
          placeholder={`Bonjour ${message.firstName},\n\nMerci pour votre message...`}
          className="bg-neutral-900 border-white/10 text-white min-h-[150px] resize-none"
        />
        <p className="text-xs text-gray-500 mt-2">
          Ce message sera pré-rempli dans WhatsApp. Vous pourrez le modifier avant l'envoi.
        </p>
      </div>

      {/* Send Button */}
      <Button
        onClick={handleSendWhatsApp}
        disabled={!message.phone}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
      >
        <Send className="w-4 h-4 mr-2" />
        Ouvrir dans WhatsApp
      </Button>

      {!message.phone && (
        <p className="text-xs text-amber-400 text-center">
          Aucun numéro de téléphone disponible pour ce contact
        </p>
      )}
    </div>
  );
}
