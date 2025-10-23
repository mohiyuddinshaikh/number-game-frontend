import { useEffect, useState } from "react";
import axios from "axios";
import env from "../../env";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../contexts/UserContext";
import { Button } from "@/components/ui/button";
import { socket } from "@/socket";
import { toast } from "sonner";
import { GetUsernameDialog } from "@/components/Dialogs/GetUsernameDialog";

export default function AllRooms() {
  const [allRooms, setAllRooms] = useState([]);
  const [roomName, setRoomName] = useState("");

  const { name, setName } = useUser();

  useEffect(() => {
    const fetchRooms = async () => {
      const response = await axios.get(`${env.VITE_API_URL}/api/all-rooms`);
      const rooms = response?.data?.rooms || [];
      console.log("rooms", rooms);
      setAllRooms(rooms);
    };

    fetchRooms();
  }, []);

  useEffect(() => {
    socket.on("error", ({ message, code }) => {
      toast.error(message);
      if (code === "GAME_IN_PROGRESS") {
        navigate("/");
      }
    });

    return () => {};
  }, []);

  const navigate = useNavigate();

  const handleJoinRoom = async (roomName) => {
    if (!roomName) return;

    if (name) {
      navigate(`/play/${roomName}`);
    } else {
      setShowUsernameDialog(true);
      setRoomName(roomName);
    }
  };

  const [showUsernameDialog, setShowUsernameDialog] = useState(false);

  const handleCloseUsernameDialog = () => {
    setShowUsernameDialog(false);
  };

  const saveNameAndJoinRoom = (userName) => {
    if (!userName) return;
    setName(userName);
    navigate(`/play/${roomName}`);
  };

  return (
    <div className="all-rooms-container bg-violet-300 min-h-screen w-screen flex justify-center items-center">
      <div className="h-full w-4/5 flex justify-center items-center p-8">
        <div className="choose-room">
          <h2 className="text-xl">
            Hello <span className="capitalize">{name}</span>! Choose a room:
          </h2>
          <div className="rooms-list flex flex-col gap-4 pt-4">
            {allRooms.map((room) => {
              return (
                <Button
                  variant="outline"
                  key={room?.name}
                  className="room-card h-12  flex justify-between items-center px-4 cursor-pointer"
                  onClick={() => handleJoinRoom(room?.name)}
                >
                  <h3>{room?.displayName}</h3>
                </Button>
              );
            })}
          </div>
        </div>
        <GetUsernameDialog
          showUsernameDialog={showUsernameDialog}
          closeUserName={handleCloseUsernameDialog}
          saveNameAndJoinRoom={saveNameAndJoinRoom}
        />
      </div>
    </div>
  );
}
