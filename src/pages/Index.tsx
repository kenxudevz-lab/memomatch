import { useState } from "react";
import { SessionSetup } from "@/components/SessionSetup";
import { WordList } from "@/components/WordList";
import { hskVocabulary } from "@/data/hskVocabulary";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const Index = () => {
  const [participantName, setParticipantName] = useState<string>("");
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);
  const { toast } = useToast();

  const handleStartSession = (name: string) => {
    setParticipantName(name);
    setSessionStarted(true);
  };

  const handleSelectWord = (wordId: string) => {
    if (selectedWords.length >= 15 && !selectedWords.includes(wordId)) {
      toast({
        title: "Selection limit reached",
        description: "You can only select up to 15 words per session",
        variant: "destructive",
      });
      return;
    }
    setSelectedWords((prev) =>
      prev.includes(wordId)
        ? prev.filter((id) => id !== wordId)
        : [...prev, wordId]
    );
  };

  const handleBulkSelect = () => {
    if (selectedWords.length >= 15) {
      toast({
        title: "Selection limit reached",
        description: "You can only select up to 15 words per session",
        variant: "destructive",
      });
      return;
    }

    const unselectedWords = hskVocabulary
      .filter((word) => !selectedWords.includes(word.id))
      .map((word) => word.id);

    // Get the first 5 unselected words instead of random ones
    const wordsToAdd = unselectedWords
      .slice(0, Math.min(5, 15 - selectedWords.length));

    if (wordsToAdd.length === 0) {
      toast({
        title: "No more words available",
        description: "There are no more unselected words to add",
        variant: "destructive",
      });
      return;
    }

    setSelectedWords((prev) => [...prev, ...wordsToAdd]);
    toast({
      title: "Words added",
      description: `Added ${wordsToAdd.length} new words to your selection`,
    });
  };

  const progress = (selectedWords.length / 15) * 100;

  return (
    <div className="min-h-screen">
      <div className="container py-8 max-w-5xl">
        {!sessionStarted ? (
          <SessionSetup onStart={handleStartSession} />
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-card/80 backdrop-blur-xl p-6 rounded-2xl shadow-card border border-border/50">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="text-xs font-semibold text-primary/80 tracking-wider uppercase mb-1">
                    Active Session
                  </div>
                  <h1 className="text-3xl font-extrabold tracking-tight">
                    {participantName}
                  </h1>
                </div>
                <Button
                  onClick={handleBulkSelect}
                  className="rounded-xl bg-gradient-primary hover:shadow-glow transition-all font-semibold"
                >
                  + Add Next 5 Words
                </Button>
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Selection progress</span>
                  <span className="font-semibold text-foreground">
                    {selectedWords.length} <span className="text-muted-foreground">/ 15</span>
                  </span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
            <WordList
              words={hskVocabulary}
              selectedWords={selectedWords}
              onSelectWord={handleSelectWord}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;