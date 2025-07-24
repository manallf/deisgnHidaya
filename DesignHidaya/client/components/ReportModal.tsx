import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AlertTriangle } from "lucide-react";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  questionId: number;
  questionText: string;
}

export default function ReportModal({
  isOpen,
  onClose,
  questionId,
  questionText,
}: ReportModalProps) {
  const [reportType, setReportType] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reportTypes = [
    { value: "inappropriate", label: "Inappropriate content" },
    { value: "spam", label: "Spam or advertisement" },
    { value: "harassment", label: "Harassment or bullying" },
    { value: "misinformation", label: "Misinformation" },
    { value: "hate-speech", label: "Hate speech" },
    { value: "other", label: "Other" },
  ];

  const handleSubmit = async () => {
    if (!reportType) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Report submitted:", {
        questionId,
        reportType,
        description,
        timestamp: new Date().toISOString(),
      });

      // Reset form and close modal
      setReportType("");
      setDescription("");
      onClose();

      // Show success message (you might want to use a toast notification here)
      alert(
        "Report submitted successfully. Thank you for helping keep our community safe.",
      );
    } catch (error) {
      console.error("Failed to submit report:", error);
      alert("Failed to submit report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setReportType("");
      setDescription("");
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="w-5 h-5" />
            Report Content
          </DialogTitle>
          <DialogDescription>
            Help us maintain a safe and respectful community by reporting
            inappropriate content.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Question Preview */}
          <div className="p-3 bg-gray-50 rounded-lg border">
            <Label className="text-sm font-medium text-gray-700">
              Reporting question:
            </Label>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {questionText}
            </p>
          </div>

          {/* Report Type Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              What's wrong with this content?
            </Label>
            <RadioGroup value={reportType} onValueChange={setReportType}>
              {reportTypes.map((type) => (
                <div key={type.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={type.value} id={type.value} />
                  <Label
                    htmlFor={type.value}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {type.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Additional Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Additional details (optional)
            </Label>
            <Textarea
              id="description"
              placeholder="Please provide any additional context or details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter className="sm:justify-start">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleSubmit}
            disabled={!reportType || isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Report"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
