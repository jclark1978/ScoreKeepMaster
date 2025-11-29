import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AddPlayerProps {
  onAdd: (name: string) => void;
}

export function AddPlayer({ onAdd }: AddPlayerProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName("");
      // Keep expanded for rapid entry, or close? Let's keep open if they want to add more
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              className="rounded-full shadow-lg hover:shadow-primary/25 text-lg px-8 py-6 font-display"
              onClick={() => setIsExpanded(true)}
              data-testid="button-add-player-start"
            >
              <Plus className="mr-2 h-5 w-5" />
              Add Player
            </Button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            onSubmit={handleSubmit}
            className="relative flex gap-2 bg-white p-2 rounded-full shadow-xl border border-border/50"
          >
            <Input
              autoFocus
              type="text"
              placeholder="Enter player name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-none shadow-none focus-visible:ring-0 bg-transparent pl-6 text-lg"
              data-testid="input-player-name"
            />
            <div className="flex gap-2">
              <Button 
                type="submit" 
                size="icon"
                disabled={!name.trim()}
                className="rounded-full h-10 w-10 shrink-0"
                data-testid="button-submit-player"
              >
                <Plus className="h-5 w-5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(false)}
                className="rounded-full h-10 w-10 shrink-0 text-muted-foreground hover:bg-muted"
                data-testid="button-cancel-add"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
