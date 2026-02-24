import { Link, useLocation } from "react-router-dom";
import { SignInButton, UserButton, useUser } from "@clerk/clerk-react";
import { Trophy, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { UserTypeDialog } from "./UserTypeDialog";
import { CoachSubscriptionDialog } from "./CoachSubscriptionDialog";
import { CoachRegistrationFlow } from "./CoachRegistrationFlow";
import { useState } from "react";

export function Header() {
  const location = useLocation();
  const { isSignedIn } = useUser();
  const [userTypeDialogOpen, setUserTypeDialogOpen] = useState(false);
  const [subscriptionDialogOpen, setSubscriptionDialogOpen] = useState(false);
  const [registrationFlowOpen, setRegistrationFlowOpen] = useState(false);

  const handleSignUp = () => {
    setUserTypeDialogOpen(true);
  };

  const handleCoachSelected = () => {
    setSubscriptionDialogOpen(true);
  };

  const handleSubscriptionContinue = () => {
    setSubscriptionDialogOpen(false);
    setRegistrationFlowOpen(true);
  };

  const handleSubscriptionGoBack = () => {
    setSubscriptionDialogOpen(false);
  };

  const handleRegistrationComplete = () => {
    setRegistrationFlowOpen(false);
  };

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/coaches", label: "Find Coaches" },
    { path: "/events", label: "Events" },
    { path: "/marketplace", label: "Marketplace" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">SportConnect</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === item.path
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <>
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm">Login</Button>
              </SignInButton>
              <Button size="sm" onClick={handleSignUp}>Sign Up</Button>
            </>
          )}
        </div>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <nav className="flex flex-col gap-4 mt-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === item.path
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t mt-4">
                {isSignedIn ? (
                  <UserButton afterSignOutUrl="/" />
                ) : (
                  <div className="flex flex-col gap-2">
                    <SignInButton mode="modal">
                      <Button variant="ghost" className="w-full">Login</Button>
                    </SignInButton>
                    <Button className="w-full" onClick={handleSignUp}>Sign Up</Button>
                  </div>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      
      <UserTypeDialog
        open={userTypeDialogOpen}
        onOpenChange={setUserTypeDialogOpen}
        onCoachSelected={handleCoachSelected}
      />
      
      <CoachSubscriptionDialog
        open={subscriptionDialogOpen}
        onOpenChange={setSubscriptionDialogOpen}
        onContinue={handleSubscriptionContinue}
        onGoBack={handleSubscriptionGoBack}
      />
      
      <CoachRegistrationFlow
        open={registrationFlowOpen}
        onOpenChange={setRegistrationFlowOpen}
        onComplete={handleRegistrationComplete}
      />
    </header>
  );
}
