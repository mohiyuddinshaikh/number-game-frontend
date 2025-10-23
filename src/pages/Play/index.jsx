import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUser } from "../../contexts/UserContext.jsx";
import Board from "../../components/Board/index.jsx";
import { toast } from "sonner";
import { socket } from "@/socket.js";
import { Lobby } from "@/components/Lobby/index.jsx";
import { Button } from "@/components/ui/button.jsx";
import { LogOut } from "lucide-react";
import { GameOverDialog } from "@/components/Dialogs/GameOverDialog/index.jsx";

export default function Play() {
  const navigate = useNavigate();

  const roomName = useParams().roomName;
  const { name } = useUser();

  const [hasGameStarted, setHasGameStarted] = useState(false);
  const [board, setBoard] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState();
  const [number, setNumber] = useState(null);
  const [allPlayers, setAllPlayers] = useState([]);
  const [isGameOver, setIsGameOver] = useState({
    value: false,
    winner: "",
  });

  console.log("allPlayers", allPlayers);

  useEffect(() => {
    handleJoinRoom();

    return () => {
      socket.emit("leave-game", { roomName, userName: name });
    };
  }, []);

  useEffect(() => {
    socket.on("user-joined", (data) => {
      const {
        board: boardData,
        allPlayers: allPlayersData,
        userName: newUserName,
      } = data;
      // toast - user joined
      if (!board || !board?.length) {
        setBoard(boardData);
      }
      toast.info(`User ${newUserName} joined the room`);
      setAllPlayers(allPlayersData);
    });

    socket.on("user-left", (data) => {
      console.log("user left data", data);
      const { players, userName: leftUserName } = data;
      toast.info(`User ${leftUserName} left the room`);
      setAllPlayers(players);
    });

    socket.on("game-started", (data) => {
      console.log("Game started", data);
      setHasGameStarted(true);
      setCurrentPlayer(data?.currentPlayer?.userName);
    });

    socket.on("board-updated", (data) => {
      console.log("board updated data", data);
      if (data?.board) {
        setBoard(data?.board);
      }
      if (data?.eliminatedPlayer) {
        toast.info(
          "User " + data?.eliminatedPlayer?.userName + " has been eliminated!"
        );
        setAllPlayers((allPlayers) => {
          if (!allPlayers || !allPlayers?.length) return;
          return allPlayers.map((player) => {
            if (player?.userName === data?.eliminatedPlayer?.userName) {
              return {
                ...player,
                isEliminated: true,
              };
            } else {
              return player;
            }
          });
        });
      }
    });

    socket.on("current-player-updated", ({ currentPlayer }) => {
      setCurrentPlayer(currentPlayer?.userName);
    });

    socket.on("your-number", ({ number }) => {
      setNumber(number);
    });

    socket.on("game-ended", (data) => {
      setIsGameOver({
        value: true,
        winner: data?.winner?.userName,
      });
      setHasGameStarted(false);
      setBoard([]);
      // navigate("/");
    });

    socket.on("room-closed", ({ message }) => {
      toast.error(message);
      navigate("/");
    });

    socket.on("server-disconnect", ({ message }) => {
      toast.error(message);
      navigate("/");
    });
  }, [board, socket]);

  const handleJoinRoom = () => {
    if (!roomName || !name) {
      navigate("/");
    }
    const userName = name || "Guest";
    socket.emit("joinRoom", {
      roomName: roomName,
      userName,
    });
  };

  useEffect(() => {
    socket.on("error", ({ message, code }) => {
      toast.error(message);
      if (code === "USERNAME_TAKEN") {
        navigate("/");
      }
    });

    return () => {};
  }, []);

  const handleStartGame = () => {
    socket.emit("start-game", { roomName: roomName });
  };

  const handleStrikeBox = (boxNumber) => {
    if (currentPlayer !== name) {
      toast.info("It's not your turn!");
      return;
    }
    if (boxNumber === number) {
      toast.info("You cannot strike your own number!");
      return;
    }

    const isBoxInactive = board?.some(
      (box) => box.number === boxNumber && !box.isActive
    );

    if (isBoxInactive) {
      toast.error("This box is already inactive!");
      return;
    }

    socket.emit("strike-box", { roomName, boxNumber, userName: name });
  };

  const handleExitGame = () => {
    socket.emit("leave-game", { roomName, userName: name });
    navigate("/");
  };

  return (
    <div className="game-room-container h-screen w-screen flex flex-col justify-center items-center">
      <div className="relative w-4/5 h-full flex flex-col items-center p-8 gap-8">
        <Button
          variant="destructive"
          className="text-white self-end"
          onClick={handleExitGame}
        >
          Exit Game
          <LogOut />
        </Button>
        <Board
          board={board}
          hasGameStarted={hasGameStarted}
          handleStrikeBox={handleStrikeBox}
          yourNumber={number}
        />
        {hasGameStarted ? (
          <div className="flex flex-col gap-2 items-center">
            <div>You are: {name}</div>
            <div>Your number: {number}</div>
            <div>Now playing: {currentPlayer}</div>
          </div>
        ) : null}
        {hasGameStarted ? null : (
          <Button
            variant="default"
            onClick={handleStartGame}
            // disabled={allPlayers.length < 2}
          >
            Start Game
          </Button>
        )}
        <Lobby allPlayers={allPlayers} currentPlayer={currentPlayer} />
        <GameOverDialog isGameOver={isGameOver} />
      </div>
    </div>
  );
}
