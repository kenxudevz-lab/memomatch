import { Smile, Plus, Book, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface WordCardProps {
  word: string;
  pinyin: string;
  english: string;
  isSelected?: boolean;
  onAddToList?: () => void;
  onToggleFavorite?: () => void;
  className?: string;
}

export function WordCard({
  word,
  pinyin,
  english,
  isSelected = false,
  onAddToList,
  onToggleFavorite,
  className,
}: WordCardProps) {
  return (
    <div
      className={cn(
        "p-4 bg-white rounded-lg shadow-sm border transition-all",
        isSelected && "border-l-4 border-l-primary",
        className
      )}
    >
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="text-sm text-gray-500">{pinyin}</div>
          <div className="text-2xl font-bold">{word}</div>
          <div className="text-gray-600">{english}</div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={onToggleFavorite}
            className="p-1 hover:text-primary transition-colors"
          >
            <Heart className="h-5 w-5" />
          </button>
          <button
            onClick={onAddToList}
            className="p-1 hover:text-primary transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
          <button className="p-1 hover:text-primary transition-colors">
            <Book className="h-5 w-5" />
          </button>
          <button className="p-1 hover:text-primary transition-colors">
            <Smile className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}