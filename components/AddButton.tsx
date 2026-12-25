"use client";
import { Check, Plus } from "lucide-react";
import { useStore } from "./Providers";

export function AddButton({ id }: { id: string }) {
  const { list, ready, toggle } = useStore();
  const saved = list.includes(id);
  return (
    <button onClick={() => toggle(id)} disabled={!ready} aria-pressed={saved}
      className="inline-flex items-center gap-2 rounded-md bg-white/15 px-5 py-2.5 font-semibold hover:bg-white/25">
      {saved ? <Check size={18} /> : <Plus size={18} />} {saved ? "In My List" : "Add to My List"}
    </button>
  );
}
