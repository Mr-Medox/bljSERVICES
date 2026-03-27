"use client";

import { StickyNote, Plus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Note } from "@/lib/types/admin";

interface PinnedNotesCardProps {
  notes: Note[];
}

const categoryColors = {
  general: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  client: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  project: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  reminder: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  idea: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

export default function PinnedNotesCard({ notes }: PinnedNotesCardProps) {
  const displayNotes = notes.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="group relative bg-gradient-to-br from-neutral-900 to-neutral-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all duration-300 overflow-hidden"
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/5 rounded-xl text-amber-400">
              <StickyNote className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Pinned Notes</h3>
              <p className="text-xs text-gray-500">Quick access</p>
            </div>
          </div>
          <Link
            href="/admin/notes"
            className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Plus className="w-5 h-5 text-gray-400" />
          </Link>
        </div>

        {/* Notes List */}
        <div className="space-y-3">
          {displayNotes.length === 0 ? (
            <div className="text-center py-8">
              <StickyNote className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No pinned notes yet</p>
              <Link
                href="/admin/notes"
                className="text-xs text-cyan-400 hover:text-cyan-300 mt-2 inline-block"
              >
                Create your first note
              </Link>
            </div>
          ) : (
            displayNotes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="group/note bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all cursor-pointer border border-transparent hover:border-white/10"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate mb-1">
                      {note.title}
                    </h4>
                    <p className="text-xs text-gray-400 line-clamp-2 mb-2">
                      {note.content}
                    </p>
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${categoryColors[note.category]}`}>
                      {note.category}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover/note:text-cyan-400 transition-colors flex-shrink-0 mt-1" />
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* View All Link */}
        {displayNotes.length > 0 && (
          <Link
            href="/admin/notes"
            className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group/link"
          >
            <span>View All Notes</span>
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>

      {/* Hover Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
    </motion.div>
  );
}
