"use client";

import { useState, useEffect } from "react";
import { WhatsAppTemplate } from "@/lib/types/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, Plus, Search, Filter, LayoutGrid, List, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { messageTemplatesApi } from "@/lib/api/message-templates";
import { isMockMode } from "@/lib/mockData";
import TemplateCard from "./TemplateCard";
import TemplateListRow from "./TemplateListRow";
import TemplateFormModal from "./TemplateFormModal";

// Mock templates for demo mode
const mockTemplates: WhatsAppTemplate[] = [
  {
    id: '1',
    name: { fr: 'Confirmation de rendez-vous', en: 'Appointment Confirmation' },
    category: 'reservation',
    content: {
      fr: 'Bonjour {firstName},\n\nVotre rendez-vous est confirmé pour le {date} à {time}.\n\nService: {service}\n\nNous vous attendons avec plaisir!\n\nCordialement,\nL\'équipe BLJ Services',
      en: 'Hello {firstName},\n\nYour appointment is confirmed for {date} at {time}.\n\nService: {service}\n\nWe look forward to seeing you!\n\nBest regards,\nBLJ Services Team'
    },
    variables: ['firstName', 'date', 'time', 'service'],
    isDefault: true,
    active: true,
    usageCount: 45,
    lastUsed: '2026-03-15T10:30:00Z',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-03-15T10:30:00Z',
  },
  {
    id: '2',
    name: { fr: 'Message de bienvenue', en: 'Welcome Message' },
    category: 'general',
    content: {
      fr: 'Bonjour {firstName},\n\nMerci pour votre message. Nous avons bien reçu votre demande concernant {service}.\n\nNous reviendrons vers vous dans les plus brefs délais.\n\nCordialement,\nL\'équipe BLJ Services',
      en: 'Hello {firstName},\n\nThank you for your message. We have received your request regarding {service}.\n\nWe will get back to you as soon as possible.\n\nBest regards,\nBLJ Services Team'
    },
    variables: ['firstName', 'service'],
    isDefault: true,
    active: true,
    usageCount: 128,
    lastUsed: '2026-03-16T14:20:00Z',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-03-16T14:20:00Z',
  },
  {
    id: '3',
    name: { fr: 'Rappel de rendez-vous', en: 'Appointment Reminder' },
    category: 'reminder',
    content: {
      fr: 'Bonjour {firstName},\n\nCeci est un rappel pour votre rendez-vous demain à {time}.\n\nService: {service}\n\nÀ bientôt!\n\nL\'équipe BLJ Services',
      en: 'Hello {firstName},\n\nThis is a reminder for your appointment tomorrow at {time}.\n\nService: {service}\n\nSee you soon!\n\nBLJ Services Team'
    },
    variables: ['firstName', 'time', 'service'],
    isDefault: false,
    active: true,
    usageCount: 32,
    lastUsed: '2026-03-14T16:00:00Z',
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-03-14T16:00:00Z',
  },
];

export default function TemplateManagement() {
  const useMock = isMockMode();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<WhatsAppTemplate | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(9);

  // Fetch templates from API
  const { data: templates = [], isLoading } = useQuery({
    queryKey: ['message-templates', categoryFilter, searchQuery],
    queryFn: () => {
      if (useMock) {
        // Return mock data
        return Promise.resolve(mockTemplates);
      }
      return messageTemplatesApi.getAll({
        category: categoryFilter !== 'all' ? categoryFilter : undefined,
        search: searchQuery || undefined,
      });
    },
    enabled: true,
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: Omit<WhatsAppTemplate, 'id' | 'createdAt' | 'updatedAt'>) => 
      messageTemplatesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['message-templates'] });
      toast.success("Template created successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create template");
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<WhatsAppTemplate> }) =>
      messageTemplatesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['message-templates'] });
      toast.success("Template updated successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update template");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => messageTemplatesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['message-templates'] });
      toast.success("Template deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete template");
    },
  });

  // Load view preference from localStorage
  useEffect(() => {
    const savedView = localStorage.getItem('templateViewMode');
    if (savedView === 'list' || savedView === 'grid') {
      setViewMode(savedView);
    }
  }, []);

  // Save view preference to localStorage
  const handleViewModeChange = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    localStorage.setItem('templateViewMode', mode);
  };

  const handleCreateTemplate = () => {
    setEditingTemplate(null);
    setIsModalOpen(true);
  };

  const handleEditTemplate = (template: WhatsAppTemplate) => {
    setEditingTemplate(template);
    setIsModalOpen(true);
  };

  const handleDuplicateTemplate = async (template: WhatsAppTemplate) => {
    const newTemplate: Omit<WhatsAppTemplate, 'id' | 'createdAt' | 'updatedAt'> = {
      name: {
        fr: `${template.name.fr} (Copie)`,
        en: `${template.name.en} (Copy)`,
      },
      category: template.category,
      content: template.content,
      variables: template.variables,
      isDefault: false,
      active: template.active,
      usageCount: 0,
    };
    
    if (useMock) {
      toast.success("Template duplicated successfully! (Demo Mode)");
    } else {
      createMutation.mutate(newTemplate);
    }
  };

  const handleDeleteTemplate = async (template: WhatsAppTemplate) => {
    if (!confirm(`Are you sure you want to delete "${template.name.en}"?`)) return;
    
    if (useMock) {
      toast.success("Template deleted successfully! (Demo Mode)");
    } else {
      deleteMutation.mutate(template.id);
    }
  };

  const handleSetDefault = async (template: WhatsAppTemplate) => {
    if (useMock) {
      toast.success(`"${template.name.en}" set as default! (Demo Mode)`);
    } else {
      updateMutation.mutate({
        id: template.id,
        data: { isDefault: true },
      });
    }
  };

  const handleSaveTemplate = async (templateData: Omit<WhatsAppTemplate, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingTemplate) {
      if (useMock) {
        toast.success("Template updated successfully! (Demo Mode)");
      } else {
        updateMutation.mutate({
          id: editingTemplate.id,
          data: templateData,
        });
      }
    } else {
      if (useMock) {
        toast.success("Template created successfully! (Demo Mode)");
      } else {
        createMutation.mutate(templateData);
      }
    }
    setIsModalOpen(false);
    setEditingTemplate(null);
  };

  // Filter templates (client-side filtering for mock mode only)
  const filteredTemplates = useMock ? templates.filter(template => {
    const matchesSearch = 
      template.name.fr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.content.fr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.content.en.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || template.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  }) : templates;

  // Pagination
  const totalPages = Math.ceil(filteredTemplates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTemplates = filteredTemplates.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter]);

  return (
    <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <MessageCircle className="text-emerald-400" />
            WhatsApp Templates
            {useMock && (
              <span className="px-2 py-0.5 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Demo
              </span>
            )}
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage message templates for quick responses
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* View Toggle */}
          <div className="flex bg-black/50 border border-white/10 rounded-lg p-1">
            <Button
              size="sm"
              variant="ghost"
              className={`h-8 w-8 p-0 ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-gray-400'}`}
              onClick={() => handleViewModeChange('grid')}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className={`h-8 w-8 p-0 ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-gray-400'}`}
              onClick={() => handleViewModeChange('list')}
              title="List view"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          
          <Button 
            onClick={handleCreateTemplate}
            className="bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            <Plus size={16} className="mr-2" />
            Create Template
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="pl-10 bg-black/50 border-white/10 text-white"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[200px] bg-black/50 border-white/10 text-white">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-neutral-900 border-white/10">
            <SelectItem value="all" className="text-white">All Categories</SelectItem>
            <SelectItem value="general" className="text-white">General</SelectItem>
            <SelectItem value="reservation" className="text-white">Reservation</SelectItem>
            <SelectItem value="followup" className="text-white">Follow-up</SelectItem>
            <SelectItem value="cancellation" className="text-white">Cancellation</SelectItem>
            <SelectItem value="reminder" className="text-white">Reminder</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Templates Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
          {paginatedTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onEdit={handleEditTemplate}
              onDuplicate={handleDuplicateTemplate}
              onDelete={handleDeleteTemplate}
              onSetDefault={handleSetDefault}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-2 mb-6">
          {paginatedTemplates.map((template) => (
            <TemplateListRow
              key={template.id}
              template={template}
              onEdit={handleEditTemplate}
              onDuplicate={handleDuplicateTemplate}
              onDelete={handleDeleteTemplate}
              onSetDefault={handleSetDefault}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No templates found</h3>
          <p className="text-gray-400 text-sm mb-4">
            {searchQuery || categoryFilter !== "all" 
              ? "Try adjusting your filters" 
              : "Create your first template to get started"}
          </p>
          {!searchQuery && categoryFilter === "all" && (
            <Button 
              onClick={handleCreateTemplate}
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              <Plus size={16} className="mr-2" />
              Create Template
            </Button>
          )}
        </div>
      )}

      {/* Pagination */}
      {filteredTemplates.length > 0 && totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <p className="text-sm text-gray-400">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredTemplates.length)} of {filteredTemplates.length} templates
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="border-white/10 text-white hover:bg-white/10 disabled:opacity-50"
            >
              Previous
            </Button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  size="sm"
                  variant="outline"
                  onClick={() => setCurrentPage(page)}
                  className={`border-white/10 w-8 h-8 p-0 ${
                    currentPage === page 
                      ? 'bg-emerald-500 text-white border-emerald-500' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="border-white/10 text-white hover:bg-white/10 disabled:opacity-50"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Template Form Modal */}
      <TemplateFormModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTemplate(null);
        }}
        template={editingTemplate}
        onSave={handleSaveTemplate}
      />
    </div>
  );
}
