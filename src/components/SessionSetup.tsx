import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles } from "lucide-react";

interface SessionSetupProps {
  onStart: (participantName: string) => void;
}

export function SessionSetup({ onStart }: SessionSetupProps) {
  const [participantName, setParticipantName] = useState("");

  return (
    <div className="min-h-[80vh] flex items-center justify-center animate-fade-in">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-semibold tracking-wide uppercase mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            HSK Vocabulary Trainer
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-primary bg-clip-text text-transparent">
            学而时习之
          </h1>
          <p className="text-muted-foreground mt-3">
            Begin a personalized learning session
          </p>
        </div>

        <div className="bg-card/80 backdrop-blur-xl p-8 rounded-2xl shadow-elevated border border-border/50">
          <h2 className="text-xl font-bold mb-6 text-foreground">Start New Session</h2>
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2 text-foreground">
                Participant Name
              </label>
              <Input
                id="name"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="Enter participant's name"
                className="h-11 rounded-xl border-border/60 focus-visible:ring-primary/30"
              />
            </div>
            <Button
              onClick={() => onStart(participantName)}
              disabled={!participantName}
              className="w-full h-11 rounded-xl bg-gradient-primary hover:shadow-glow transition-all font-semibold text-base"
            >
              Start Session →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
