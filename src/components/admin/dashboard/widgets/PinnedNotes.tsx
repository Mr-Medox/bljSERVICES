import PinnedNotesCard from "@/components/admin/dashboard/PinnedNotesCard";
import { Note } from "@/lib/types/admin";

interface PinnedNotesProps {
  notes: Note[];
}

export default function PinnedNotes({ notes }: PinnedNotesProps) {
  return <PinnedNotesCard notes={notes} />;
}
