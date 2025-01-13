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

  return (
    <div className="min-h-screen bg-muted">
      <div className="container py-8">
        {!sessionStarted ? (
          <SessionSetup onStart={handleStartSession} />
        ) : (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h1 className="text-2xl font-bold">
                Session with {participantName}
              </h1>
              <div className="flex items-center justify-between mt-2">
                <p className="text-gray-600">
                  Selected words: {selectedWords.length}/15
                </p>
                <Button 
                  onClick={handleBulkSelect}
                  variant="outline"
                  className="ml-4"
                >
                  Add Next 5 Words
                </Button>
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