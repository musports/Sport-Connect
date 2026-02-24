import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Check, Upload } from "lucide-react";
import backend from "~backend/client";
import { useToast } from "@/components/ui/use-toast";

interface CoachRegistrationFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: () => void;
}

export function CoachRegistrationFlow({
  open,
  onOpenChange,
  onComplete,
}: CoachRegistrationFlowProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    otpCode: "",
    profilePicture: null as File | null,
    clubPicture: null as File | null,
    clubDescription: "",
    sport: "",
    trainingLocation: "",
    trainingStartTime: "",
    trainingEndTime: "",
    subscriptionPlan: "monthly" as "monthly" | "yearly",
  });

  const [generatedOtp, setGeneratedOtp] = useState("");

  const totalSteps = 6;

  const handleNext = async () => {
    if (step === 1) {
      const dob = new Date(formData.dateOfBirth);
      const age = Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      if (age < 16) {
        toast({
          title: "Age Requirement",
          description: "You must be at least 16 years old to register as a coach.",
          variant: "destructive",
        });
        return;
      }
    }

    if (step === 2) {
      setLoading(true);
      try {
        const response = await backend.coachRegistration.generateOtp({
          email: formData.email,
          phone: formData.phone,
        });
        setGeneratedOtp(response.otpCode);
        toast({
          title: "OTP Sent",
          description: "A verification code has been sent to your email and phone.",
        });
      } catch (error) {
        console.error(error);
        toast({
          title: "Error",
          description: "Failed to send OTP. Please try again.",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }
      setLoading(false);
    }

    if (step === 3) {
      if (formData.otpCode !== generatedOtp) {
        toast({
          title: "Invalid Code",
          description: "The verification code you entered is incorrect.",
          variant: "destructive",
        });
        return;
      }
    }

    if (step === 6) {
      setLoading(true);
      try {
        await backend.coachRegistration.complete({
          ...formData,
          dateOfBirth: new Date(formData.dateOfBirth),
        });
        toast({
          title: "Registration Complete",
          description: "Welcome email has been sent. You now have coach access!",
        });
        onComplete();
        onOpenChange(false);
      } catch (error) {
        console.error(error);
        toast({
          title: "Error",
          description: "Failed to complete registration. Please try again.",
          variant: "destructive",
        });
      }
      setLoading(false);
      return;
    }

    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.surname && formData.dateOfBirth;
      case 2:
        return formData.email && formData.phone;
      case 3:
        return formData.otpCode.length === 5;
      case 4:
        return formData.profilePicture && formData.clubPicture && formData.clubDescription;
      case 5:
        return formData.sport && formData.trainingLocation && formData.trainingStartTime && formData.trainingEndTime;
      case 6:
        return true;
      default:
        return false;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Coach Registration - Step {step} of {totalSteps}</DialogTitle>
          <DialogDescription>
            Complete all steps to become a verified coach
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mb-4">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded ${
                i < step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        <div className="space-y-4">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <Label htmlFor="surname">Surname</Label>
                <Input
                  id="surname"
                  value={formData.surname}
                  onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                  placeholder="Enter your surname"
                />
              </div>
              <div>
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                />
                <p className="text-xs text-muted-foreground mt-1">You must be at least 16 years old</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="coach@example.com"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+27 XX XXX XXXX"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  maxLength={5}
                  value={formData.otpCode}
                  onChange={(e) => setFormData({ ...formData, otpCode: e.target.value })}
                  placeholder="Enter 5-digit code"
                  className="text-center text-2xl tracking-widest"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  We've sent a 5-digit code to your email and phone
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="profilePic">Profile Picture</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Input
                    id="profilePic"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData({ ...formData, profilePicture: e.target.files?.[0] || null })}
                    className="hidden"
                  />
                  <label htmlFor="profilePic" className="cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {formData.profilePicture ? formData.profilePicture.name : "Click to upload profile picture"}
                    </p>
                  </label>
                </div>
              </div>
              <div>
                <Label htmlFor="clubPic">Club Picture</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Input
                    id="clubPic"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData({ ...formData, clubPicture: e.target.files?.[0] || null })}
                    className="hidden"
                  />
                  <label htmlFor="clubPic" className="cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {formData.clubPicture ? formData.clubPicture.name : "Click to upload club picture"}
                    </p>
                  </label>
                </div>
              </div>
              <div>
                <Label htmlFor="clubDesc">Club Description</Label>
                <Input
                  id="clubDesc"
                  value={formData.clubDescription}
                  onChange={(e) => setFormData({ ...formData, clubDescription: e.target.value })}
                  placeholder="Tell us about your club"
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="sport">Sport</Label>
                <Input
                  id="sport"
                  value={formData.sport}
                  onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                  placeholder="e.g., Soccer, Basketball, Tennis"
                />
              </div>
              <div>
                <Label htmlFor="location">Training Ground Location</Label>
                <Input
                  id="location"
                  value={formData.trainingLocation}
                  onChange={(e) => setFormData({ ...formData, trainingLocation: e.target.value })}
                  placeholder="Address of training ground"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.trainingStartTime}
                    onChange={(e) => setFormData({ ...formData, trainingStartTime: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.trainingEndTime}
                    onChange={(e) => setFormData({ ...formData, trainingEndTime: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div>
                <Label>Select Your Subscription Plan</Label>
                <div className="grid md:grid-cols-2 gap-4 mt-2">
                  <Card
                    className={`p-4 cursor-pointer transition-all ${
                      formData.subscriptionPlan === "monthly"
                        ? "border-2 border-primary"
                        : "border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, subscriptionPlan: "monthly" })}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">Monthly</h4>
                        <p className="text-2xl font-bold mt-2">R400</p>
                        <p className="text-sm text-muted-foreground">per month</p>
                      </div>
                      {formData.subscriptionPlan === "monthly" && (
                        <Badge variant="default">
                          <Check className="h-3 w-3" />
                        </Badge>
                      )}
                    </div>
                  </Card>

                  <Card
                    className={`p-4 cursor-pointer transition-all ${
                      formData.subscriptionPlan === "yearly"
                        ? "border-2 border-primary"
                        : "border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, subscriptionPlan: "yearly" })}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">Yearly</h4>
                          <Badge variant="secondary" className="text-xs">SAVE 27%</Badge>
                        </div>
                        <p className="text-2xl font-bold mt-2">R3,500</p>
                        <p className="text-sm text-muted-foreground">per year</p>
                      </div>
                      {formData.subscriptionPlan === "yearly" && (
                        <Badge variant="default">
                          <Check className="h-3 w-3" />
                        </Badge>
                      )}
                    </div>
                  </Card>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">Payment Information</p>
                <p className="text-sm text-muted-foreground">
                  After clicking "Complete Registration", you'll be redirected to our secure payment page
                  to complete your {formData.subscriptionPlan} subscription of{" "}
                  {formData.subscriptionPlan === "monthly" ? "R400/month" : "R3,500/year"}.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 justify-between mt-6">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1 || loading}
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed() || loading}
          >
            {loading ? "Processing..." : step === totalSteps ? "Complete Registration" : "Next"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
