import { motion, Reorder, useDragControls } from "framer-motion";
import { Plus, Minus, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ScoreCardProps {
  id: string;
  name: string;
  score: number;
  value: any;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onNameChange: (id: string, newName: string) => void;
}

export function ScoreCard({ id, name, score, value, onIncrement, onDecrement, onRemove, onNameChange }: ScoreCardProps) {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={value}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      dragListener={false}
      dragControls={dragControls}
      className="h-full"
    >
      <Card className="h-full relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white p-6 flex flex-col items-center gap-4">
        <div className="absolute top-2 left-2 cursor-grab active:cursor-grabbing touch-none" onPointerDown={(e) => dragControls.start(e)} data-testid={`drag-handle-${id}`}>
             <GripVertical className="h-5 w-5 text-muted-foreground/50 hover:text-primary/50 transition-colors" />
        </div>

        <div className="absolute top-2 right-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
            onClick={() => onRemove(id)}
            data-testid={`button-remove-${id}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-2 mt-2">
          <span className="text-2xl font-display font-bold text-primary">
            {name.charAt(0).toUpperCase()}
          </span>
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange(id, e.target.value)}
          className="text-xl font-display font-bold text-foreground text-center w-full bg-transparent border-b-2 border-transparent hover:border-muted focus:border-primary focus:outline-none transition-colors truncate px-2"
          data-testid={`input-name-${id}`}
        />

        <div className="flex items-center gap-6 my-2">
          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-2 border-muted hover:border-destructive/50 hover:bg-destructive/5 hover:text-destructive"
              onClick={() => onDecrement(id)}
              data-testid={`button-decrement-${id}`}
            >
              <Minus className="h-6 w-6" />
            </Button>
          </motion.div>

          <motion.div 
            key={score}
            initial={{ scale: 1.2, color: "var(--primary)" }}
            animate={{ scale: 1, color: "var(--foreground)" }}
            className="w-20 text-center"
          >
            <span className="text-5xl font-display font-black tracking-tight" data-testid={`text-score-${id}`}>
              {score}
            </span>
          </motion.div>

          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-2 border-muted hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
              onClick={() => onIncrement(id)}
              data-testid={`button-increment-${id}`}
            >
              <Plus className="h-6 w-6" />
            </Button>
          </motion.div>
        </div>
      </Card>
    </Reorder.Item>
  );
}
