import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

interface CoachSubscriptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onContinue: () => void;
  onGoBack: () => void;
}

export function CoachSubscriptionDialog({
  open,
  onOpenChange,
  onContinue,
  onGoBack,
}: CoachSubscriptionDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Coach Subscription Plans</DialogTitle>
          <DialogDescription>
            Choose the plan that works best for you
          </DialogDescription>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-4 py-4">
          <Card className="p-6 border-2 hover:border-primary transition-colors">
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold">Monthly</h3>
                <p className="text-muted-foreground text-sm">Flexible subscription</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">R400</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Full coach platform access</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Unlimited athlete bookings</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Profile customization</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Cancel anytime</span>
                </li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 border-2 border-primary bg-primary/5">
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold">Yearly</h3>
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                    SAVE 27%
                  </span>
                </div>
                <p className="text-muted-foreground text-sm">Best value</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">R3,500</span>
                <span className="text-muted-foreground">/year</span>
              </div>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Full coach platform access</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Unlimited athlete bookings</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Profile customization</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm">Priority support</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={onGoBack}>
            Go Back
          </Button>
          <Button onClick={onContinue}>
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
