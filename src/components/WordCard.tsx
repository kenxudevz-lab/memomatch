import { Plus, Book, Heart, Volume2, Check } from "lucide-react";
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
        "group relative p-5 bg-card rounded-2xl border border-border/60 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300",
        isSelected && "ring-2 ring-primary/40 border-primary/30 bg-gradient-soft shadow-glow",
        className
      )}
    >
      {isSelected && (
        <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
          <Check className="h-4 w-4 text-primary-foreground" strokeWidth={3} />
        </div>
      )}
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="text-xs font-medium text-primary/80 tracking-wider uppercase">{pinyin}</div>
          <div className="text-3xl font-bold font-chinese text-foreground leading-tight">{word}</div>
          <div className="text-sm text-muted-foreground">{english}</div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onToggleFavorite}
            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            aria-label="Favorite"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
            aria-label="Pronounce"
          >
            <Volume2 className="h-4 w-4" />
          </button>
          <button
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
            aria-label="Dictionary"
          >
            <Book className="h-4 w-4" />
          </button>
          <button
            onClick={onAddToList}
            className={cn(
              "p-2 rounded-lg transition-colors",
              isSelected
                ? "text-primary bg-accent"
                : "text-muted-foreground hover:text-primary hover:bg-accent"
            )}
            aria-label="Add to list"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
