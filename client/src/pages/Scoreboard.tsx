import { useState } from "react";
import { AnimatePresence, motion, Reorder } from "framer-motion";
import { ScoreCard } from "@/components/ScoreCard";
import { AddPlayer } from "@/components/AddPlayer";
import bgImage from "@assets/generated_images/soft_playful_abstract_geometric_background.png";
import { Trophy } from "lucide-react";

interface Player {
  id: string;
  name: string;
  score: number;
}

export default function Scoreboard() {
  const [title, setTitle] = useState("Game Night Scoreboard");
  const [players, setPlayers] = useState<Player[]>([
    { id: "1", name: "Player 1", score: 0 },
    { id: "2", name: "Player 2", score: 0 },
  ]);

  const addPlayer = (name: string) => {
    const newPlayer: Player = {
      id: Date.now().toString(),
      name,
      score: 0,
    };
    setPlayers([...players, newPlayer]);
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter((p) => p.id !== id));
  };

  const updateScore = (id: string, delta: number) => {
    setPlayers(
      players.map((p) =>
        p.id === id ? { ...p, score: Math.max(0, p.score + delta) } : p
      )
    );
  };

  const updateName = (id: string, newName: string) => {
    setPlayers(
      players.map((p) => (p.id === id ? { ...p, name: newName } : p))
    );
  };

  // Find the leader(s)
  const maxScore = Math.max(...players.map((p) => p.score));
  const leaders = players.filter((p) => p.score === maxScore && p.score > 0).map(p => p.id);

  return (
    <div 
      className="min-h-screen w-full bg-cover bg-center bg-fixed flex flex-col"
      style={{ 
        backgroundImage: `url(${bgImage})`,
        backgroundColor: "var(--background)" 
      }}
    >
      {/* Overlay for better text readability if needed, but let's try keeping it fresh */}
      <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px] z-0 pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 py-8 flex-1 flex flex-col">
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 bg-white/80 backdrop-blur-md py-3 px-8 rounded-full shadow-sm border border-white/50 mb-4">
            <Trophy className="text-primary h-6 w-6" />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-3xl md:text-4xl font-display font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent focus:text-primary bg-transparent border-none focus:outline-none text-center min-w-[200px] w-auto"
              data-testid="input-scoreboard-title"
            />
          </div>
        </header>

        <main className="flex-1">
          {players.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-2xl font-display text-muted-foreground/80 mb-4">
                No players yet!
              </div>
              <p className="text-muted-foreground">Add someone to start the game.</p>
            </motion.div>
          ) : (
            <Reorder.Group 
              axis="y"
              values={players} 
              onReorder={setPlayers}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-24"
            >
              <AnimatePresence>
                {players.map((player) => (
                  <div key={player.id} className="relative">
                    {leaders.includes(player.id) && (
                      <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 12 }}
                        className="absolute -top-4 -right-2 z-20 bg-yellow-400 text-yellow-900 font-bold px-3 py-1 rounded-full shadow-lg border-2 border-white transform rotate-12 text-sm"
                      >
                        Leader! 👑
                      </motion.div>
                    )}
                    <ScoreCard
                      id={player.id}
                      name={player.name}
                      score={player.score}
                      value={player}
                      onIncrement={() => updateScore(player.id, 1)}
                      onDecrement={() => updateScore(player.id, -1)}
                      onRemove={removePlayer}
                      onNameChange={updateName}
                    />
                  </div>
                ))}
              </AnimatePresence>
            </Reorder.Group>
          )}
        </main>

        <div className="fixed bottom-8 left-0 right-0 z-50 px-4 pointer-events-none">
          <div className="pointer-events-auto">
            <AddPlayer onAdd={addPlayer} />
          </div>
        </div>
      </div>
    </div>
  );
}
