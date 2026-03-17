"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { WhatsAppTemplate } from "@/lib/types/admin";
import { MessageCircle, Languages, Star, Sparkles } from "lucide-react";

interface TemplateFormModalProps {
  open: boolean;
  onClose: () => void;
  template?: WhatsAppTemplate | null;
  onSave: (template: Omit<WhatsAppTemplate, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const availableVariables = [
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'clientName', label: 'Full Name' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'service', label: 'Service' },
  { key: 'company', label: 'Company' },
  { key: 'phone', label: 'Phone' },
  { key: 'email', label: 'Email' },
];

export default function TemplateFormModal({ open, onClose, template, onSave }: TemplateFormModalProps) {
  const [formData, setFormData] = useState({
    nameFr: "",
    nameEn: "",
    category: "general" as WhatsAppTemplate['category'],
    contentFr: "",
    contentEn: "",
    isDefault: false,
    active: true,
  });

  useEffect(() => {
    if (template) {
      setFormData({
        nameFr: template.name.fr,
        nameEn: template.name.en,
        category: template.category,
        contentFr: template.content.fr,
        contentEn: template.content.en,
        isDefault: template.isDefault,
        active: template.active,
      });
    } else {
      setFormData({
        nameFr: "",
        nameEn: "",
        category: "general",
        contentFr: "",
        contentEn: "",
        isDefault: false,
        active: true,
      });
    }
  }, [template, open]);

  const insertVariable = (variable: string, lang: 'fr' | 'en') => {
    const field = lang === 'fr' ? 'contentFr' : 'contentEn';
    const textarea = document.getElementById(`${field}-textarea`) as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = formData[field];
      const before = text.substring(0, start);
      const after = text.substring(end);
      const newText = `${before}{${variable}}${after}`;
      setFormData({ ...formData, [field]: newText });
      
      // Set cursor position after inserted variable
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + variable.length + 2, start + variable.length + 2);
      }, 0);
    }
  };

  const extractVariables = (text: string): string[] => {
    const matches = text.match(/\{(\w+)\}/g);
    if (!matches) return [];
    return [...new Set(matches.map(m => m.slice(1, -1)))];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const allVariables = [
      ...extractVariables(formData.contentFr),
      ...extractVariables(formData.contentEn),
    ];
    const uniqueVariables = [...new Set(allVariables)];

    const templateData: Omit<WhatsAppTemplate, 'id' | 'createdAt' | 'updatedAt'> = {
      name: {
        fr: formData.nameFr,
        en: formData.nameEn,
      },
      category: formData.category,
      content: {
        fr: formData.contentFr,
        en: formData.contentEn,
      },
      variables: uniqueVariables,
      isDefault: formData.isDefault,
      active: formData.active,
      usageCount: template?.usageCount || 0,
      lastUsed: template?.lastUsed,
    };

    onSave(templateData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-neutral-900 border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-white flex items-center gap-2">
            <MessageCircle className="text-emerald-400" size={24} />
            {template ? 'Edit Template' : 'Create Template'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Template Names */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Template Name (French)
              </label>
              <Input
                value={formData.nameFr}
                onChange={(e) => setFormData({ ...formData, nameFr: e.target.value })}
                placeholder="Confirmation de rendez-vous"
                className="bg-black/50 border-white/10 text-white"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Template Name (English)
              </label>
              <Input
                value={formData.nameEn}
                onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                placeholder="Appointment Confirmation"
                className="bg-black/50 border-white/10 text-white"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Category</label>
            <Select value={formData.category} onValueChange={(value: any) => setFormData({ ...formData, category: value })}>
              <SelectTrigger className="bg-black/50 border-white/10 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-neutral-900 border-white/10">
                <SelectItem value="general" className="text-white">General Messages</SelectItem>
                <SelectItem value="reservation" className="text-white">Reservation Confirmations</SelectItem>
                <SelectItem value="followup" className="text-white">Follow-ups</SelectItem>
                <SelectItem value="cancellation" className="text-white">Cancellations</SelectItem>
                <SelectItem value="reminder" className="text-white">Reminders</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Available Variables */}
          <div className="bg-black/30 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-gray-300">Available Variables</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {availableVariables.map((variable) => (
                <Badge
                  key={variable.key}
                  className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 cursor-help"
                  title={`Click to insert {${variable.key}}`}
                >
                  {`{${variable.key}}`} - {variable.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* French Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <Languages className="w-4 h-4" />
                Content (French)
              </label>
              <div className="flex gap-1">
                {availableVariables.slice(0, 5).map((variable) => (
                  <Button
                    key={variable.key}
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-6 px-2 text-xs text-cyan-400 hover:bg-cyan-500/10"
                    onClick={() => insertVariable(variable.key, 'fr')}
                  >
                    +{variable.key}
                  </Button>
                ))}
              </div>
            </div>
            <Textarea
              id="contentFr-textarea"
              value={formData.contentFr}
              onChange={(e) => setFormData({ ...formData, contentFr: e.target.value })}
              placeholder="Bonjour {firstName},&#10;&#10;Votre rendez-vous est confirmé pour le {date} à {time}.&#10;&#10;Cordialement,&#10;L'équipe BLJ Services"
              className="bg-black/50 border-white/10 text-white min-h-[150px] font-mono text-sm"
              required
            />
          </div>

          {/* English Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <Languages className="w-4 h-4" />
                Content (English)
              </label>
              <div className="flex gap-1">
                {availableVariables.slice(0, 5).map((variable) => (
                  <Button
                    key={variable.key}
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-6 px-2 text-xs text-cyan-400 hover:bg-cyan-500/10"
                    onClick={() => insertVariable(variable.key, 'en')}
                  >
                    +{variable.key}
                  </Button>
                ))}
              </div>
            </div>
            <Textarea
              id="contentEn-textarea"
              value={formData.contentEn}
              onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
              placeholder="Hello {firstName},&#10;&#10;Your appointment is confirmed for {date} at {time}.&#10;&#10;Best regards,&#10;BLJ Services Team"
              className="bg-black/50 border-white/10 text-white min-h-[150px] font-mono text-sm"
              required
            />
          </div>

          {/* Options */}
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:border-amber-500/30 transition-colors">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="w-5 h-5 rounded border-white/20 bg-black/50 text-amber-500 focus:ring-amber-500"
              />
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400" />
                <div>
                  <span className="text-white font-medium">Set as Default Template</span>
                  <p className="text-xs text-gray-400 mt-1">This template will be auto-selected for this category</p>
                </div>
              </div>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:border-emerald-500/30 transition-colors">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="w-5 h-5 rounded border-white/20 bg-black/50 text-emerald-500 focus:ring-emerald-500"
              />
              <div>
                <span className="text-white font-medium">Active Template</span>
                <p className="text-xs text-gray-400 mt-1">Template will be available for selection</p>
              </div>
            </label>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-white/10 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-emerald-500 text-white hover:bg-emerald-600 font-bold"
            >
              {template ? 'Update Template' : 'Create Template'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
