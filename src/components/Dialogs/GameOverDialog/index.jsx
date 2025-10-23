import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import gameOverImg from "@/assets/game-over.svg"; // optional image

export function GameOverDialog({ isGameOver }) {
  const navigate = useNavigate();

  const { value: gameOver, winner: winnerName } = isGameOver;

  return (
    <Dialog open={gameOver}>
      <DialogContent
        className="max-w-sm text-center flex flex-col items-center gap-4 p-8 rounded-2xl shadow-xl [&>button[aria-label='Close']]:hidden [&>button.absolute]:hidden"
        onEscapeKeyDown={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        {/* Optional image / graphic */}
        <img
          src={gameOverImg}
          alt="Game Over"
          className="w-32 h-32 object-contain"
        />

        <div className="flex flex-col items-center gap-2">
          <h2 className="text-2xl font-bold text-gray-800">Game Over!</h2>
          <p className="text-lg text-gray-600">
            🎉{" "}
            <span className="font-semibold text-primary capitalize">
              {winnerName}
            </span>{" "}
            is the winner!
          </p>
        </div>

        <Button
          onClick={() => navigate("/")}
          className="mt-4 flex items-center gap-2"
        >
          <Home size={18} className="mt-1" />
          Back to Home
        </Button>
      </DialogContent>
    </Dialog>
  );
}
