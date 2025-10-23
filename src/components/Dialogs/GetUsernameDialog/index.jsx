import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export function GetUsernameDialog({
  showUsernameDialog,
  closeUserName,
  saveNameAndJoinRoom,
}) {
  const name = useRef("");

  const handleSubmit = (e) => {
    e.preventDefault();
    saveNameAndJoinRoom(name.current);
  };

  return (
    <Dialog open={showUsernameDialog} onOpenChange={closeUserName}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Hey, What do we call you?</DialogTitle>
        </DialogHeader>

        {/* form must be INSIDE DialogContent */}
        <form onSubmit={handleSubmit} className="grid gap-4 mb-4 mt-6">
          <Input
            id="name-1"
            name="name"
            placeholder="Enter Name..."
            onChange={(e) => (name.current = e.target.value)}
          />
          <DialogFooter>
            <Button type="submit">
              Join Room
              <ArrowRight className="mt-0.5" />
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
