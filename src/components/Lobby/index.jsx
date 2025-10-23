import classNames from "classnames";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { X } from "lucide-react";

export const Lobby = ({ allPlayers, currentPlayer }) => {
  // Player list
  function generateFourDigitNumber() {
    return Math.floor(1000 + Math.random() * 9000);
  }
  // Player list
  return (
    <div className="allPlayersList w-full overflow-x-scroll flex flex-col items-center absolute bottom-0 text-center text-black p-4 rounded-lg [box-shadow:0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      {/* <div className="py-1">Lobby</div> */}
      <div className="flex flex-no-wrap gap-3">
        {allPlayers?.map((player, index) => {
          console.log("allPlayers, player", allPlayers, player);
          const isCurrentPlayer = player.userName === currentPlayer;
          return (
            <div className="flex flex-col text-center " key={index}>
              <Avatar
                className={classNames(
                  "w-16 h-16 rounded-full border-4 bg-black border-[#FF007F] relative",
                  {
                    "w-16 h-16 border-4 border-[#9B00FF] animate-pulse":
                      isCurrentPlayer,
                    "bg-gray-600 opacity-30": player?.isEliminated,
                  }
                )}
              >
                {player?.isEliminated ? (
                  <X className="text-red-600 absolute z-10 w-full h-full" />
                ) : null}
                <AvatarImage
                  src={`https://robohash.org/someString/${generateFourDigitNumber()}`}
                />
                <AvatarFallback>{player?.userName?.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <span className="mt-2 text-sm font-bold text-black">
                {player.userName}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
