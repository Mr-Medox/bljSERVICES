"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RowsPerPageSelectProps {
  value: number;
  onChange: (value: number) => void;
}

export default function RowsPerPageSelect({ value, onChange }: RowsPerPageSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-400 whitespace-nowrap">Rows per page:</span>
      <Select
        value={value.toString()}
        onValueChange={(val) => onChange(Number(val))}
      >
        <SelectTrigger className="w-[70px] h-9 bg-neutral-900 border-white/10 text-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-neutral-900 border-white/10">
          <SelectItem value="10" className="text-white hover:bg-white/5">10</SelectItem>
          <SelectItem value="25" className="text-white hover:bg-white/5">25</SelectItem>
          <SelectItem value="50" className="text-white hover:bg-white/5">50</SelectItem>
          <SelectItem value="100" className="text-white hover:bg-white/5">100</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
