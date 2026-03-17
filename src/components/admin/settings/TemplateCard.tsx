"use client";

import { WhatsAppTemplate } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Edit, Copy, Trash2, TrendingUp } from "lucide-react";

interface TemplateCardProps {
  template: WhatsAppTemplate;
  onEdit: (template: WhatsAppTemplate) => void;
  onDuplicate: (template: WhatsAppTemplate) => void;
  onDelete: (template: WhatsAppTemplate) => void;
  onSetDefault: (template: WhatsAppTemplate) => void;
}

const categoryConfig = {
  general: { label: 'General', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  reservation: { label: 'Reservation', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  followup: { label: 'Follow-up', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  cancellation: { label: 'Cancellation', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  reminder: { label: 'Reminder', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
};

export default function TemplateCard({ 
  template, 
  onEdit, 
  onDuplicate, 
  onDelete,
  onSetDefault 
}: TemplateCardProps) {
  const categoryStyle = categoryConfig[template.category];

  return (
    <div className="group relative bg-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 hover:border-white/20 transition-all duration-300">
      {/* Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:via-purple-500/5 group-hover:to-blue-500/5 rounded-2xl transition-all duration-300 pointer-events-none" />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-bold text-white">{template.name.fr}</h3>
              {template.isDefault && (
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`text-xs ${categoryStyle.color} border`}>
                {categoryStyle.label}
              </Badge>
              {!template.active && (
                <Badge variant="outline" className="text-xs text-gray-500">
                  Inactive
                </Badge>
              )}
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-white/10"
              onClick={() => onSetDefault(template)}
              title="Set as default"
            >
              <Star className={`w-4 h-4 ${template.isDefault ? 'text-amber-400 fill-amber-400' : 'text-gray-400'}`} />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-white/10"
              onClick={() => onEdit(template)}
              title="Edit"
            >
              <Edit className="w-4 h-4 text-gray-400" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-white/10"
              onClick={() => onDuplicate(template)}
              title="Duplicate"
            >
              <Copy className="w-4 h-4 text-gray-400" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-red-500/20"
              onClick={() => onDelete(template)}
              title="Delete"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </Button>
          </div>
        </div>

        {/* Content Preview */}
        <div className="bg-black/30 border border-white/5 rounded-xl p-4 mb-4">
          <p className="text-gray-300 text-sm line-clamp-3">
            {template.content.fr}
          </p>
        </div>

        {/* Variables */}
        {template.variables.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {template.variables.map((variable) => (
              <span
                key={variable}
                className="px-2 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-md text-cyan-400 text-xs font-mono"
              >
                {`{${variable}}`}
              </span>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>Used {template.usageCount} times</span>
          </div>
          {template.lastUsed && (
            <span>Last used: {new Date(template.lastUsed).toLocaleDateString()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
