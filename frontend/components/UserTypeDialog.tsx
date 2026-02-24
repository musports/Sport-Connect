import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Users, Trophy } from "lucide-react";
import { SignUpButton } from "@clerk/clerk-react";

interface UserTypeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCoachSelected: () => void;
}

export function UserTypeDialog({ open, onOpenChange, onCoachSelected }: UserTypeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Join SportConnect</DialogTitle>
          <DialogDescription>
            Are you an athlete looking for coaching or a coach ready to share your expertise?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <SignUpButton mode="modal">
            <Button
              variant="outline"
              className="h-24 flex flex-col gap-2"
            >
              <Users className="h-8 w-8" />
              <div>
                <div className="font-semibold">I'm an Athlete</div>
                <div className="text-xs text-muted-foreground">Find coaches and join events</div>
              </div>
            </Button>
          </SignUpButton>
          <Button
            variant="outline"
            className="h-24 flex flex-col gap-2"
            onClick={() => {
              onOpenChange(false);
              onCoachSelected();
            }}
          >
            <Trophy className="h-8 w-8" />
            <div>
              <div className="font-semibold">I'm a Coach</div>
              <div className="text-xs text-muted-foreground">Offer coaching services</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
