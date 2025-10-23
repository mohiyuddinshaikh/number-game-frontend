import classNames from "classnames";

export default function Board({
  board,
  yourNumber,
  hasGameStarted,
  handleStrikeBox,
}) {
  if (!board || !board.length) {
    return;
  }

  // create 20 cells, prefilling from the optional `board` prop
  const cells = Array.from({ length: board?.length }, (_, i) =>
    board && board[i] !== undefined ? board[i] : null
  );

  return (
    <div className="flex flex-col gap-3 mt-16">
      {[0, 1].map((row) => (
        <div key={row} className="grid grid-cols-10 gap-2">
          {cells.slice(row * 10, row * 10 + 10).map((cell, idx) => {
            const index = row * 10 + idx;
            const { number, isActive } = cell;
            const disabled = !hasGameStarted || !isActive;
            return (
              <div
                key={index}
                className={classNames(
                  "w-12 h-12 flex items-center justify-center border rounded bg-white text-sm font-medium cursor-pointer",
                  {
                    " !bg-gray-400 !cursor-not-allowed": disabled,
                    "!bg-blue-500 text-white border-blue-600 shadow-lg scale-105":
                      yourNumber === number,
                  }
                )}
                aria-label={`cell-${index + 1}`}
                onClick={() => handleStrikeBox(number)}
              >
                {number}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
