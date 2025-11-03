import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings } from "lucide-react";
import { getUsername, setUsername } from "@/lib/storage";
import { toast } from "sonner";

export const SettingsButton = () => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleOpen = () => {
    setInputValue(getUsername());
    setOpen(true);
  };

  const handleSave = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      toast.error("Username cannot be empty");
      return;
    }
    
    if (trimmed.length < 3) {
      toast.error("Username must be at least 3 characters");
      return;
    }
    
    if (trimmed.length > 20) {
      toast.error("Username must be 20 characters or less");
      return;
    }

    setUsername(trimmed);
    toast.success("Username updated! 🌊");
    setOpen(false);
    window.location.reload(); // Refresh to update leaderboard
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleOpen}
        className="absolute top-4 right-4"
      >
        <Settings className="w-5 h-5" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="username-edit">Display Name</Label>
              <Input
                id="username-edit"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter your username..."
                maxLength={20}
              />
              <p className="text-xs text-muted-foreground">
                3-20 characters • This appears on leaderboards
              </p>
            </div>

            <Button
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
