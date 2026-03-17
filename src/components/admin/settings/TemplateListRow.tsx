"use client";

import { WhatsAppTemplate } from "@/lib/types/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Edit, Copy, Trash2, TrendingUp } from "lucide-react";

interface TemplateListRowProps {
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

export default function TemplateListRow({ 
  template, 
  onEdit, 
  onDuplicate, 
  onDelete,
  onSetDefault 
}: TemplateListRowProps) {
  const categoryStyle = categoryConfig[template.category];

  return (
    <div className="group bg-neutral-900/30 border border-white/5 rounded-xl p-4 hover:border-white/20 hover:bg-neutral-900/50 transition-all duration-200">
      <div className="flex items-center gap-4">
        {/* Default Star */}
        <button
          onClick={() => onSetDefault(template)}
          className="flex-shrink-0"
          title={template.isDefault ? "Default template" : "Set as default"}
        >
          <Star 
            className={`w-5 h-5 transition-colors ${
              template.isDefault 
                ? 'text-amber-400 fill-amber-400' 
                : 'text-gray-600 hover:text-amber-400'
            }`} 
          />
        </button>

        {/* Name & Category */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-white truncate">{template.name.fr}</h3>
            {!template.active && (
              <Badge variant="outline" className="text-xs text-gray-500 flex-shrink-0">
                Inactive
              </Badge>
            )}
          </div>
          <Badge className={`text-xs ${categoryStyle.color} border`}>
            {categoryStyle.label}
          </Badge>
        </div>

        {/* Variables Count */}
        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          <span className="text-xs text-gray-400">Variables:</span>
          <Badge variant="outline" className="text-xs text-cyan-400 border-cyan-500/20">
            {template.variables.length}
          </Badge>
        </div>

        {/* Usage Stats */}
        <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
          <TrendingUp className="w-3 h-3 text-gray-500" />
          <span className="text-xs text-gray-400">{template.usageCount} uses</span>
        </div>

        {/* Actions */}
        <div className="flex gap-1 flex-shrink-0">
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
    </div>
  );
}
