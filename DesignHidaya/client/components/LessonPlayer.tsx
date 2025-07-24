import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  X,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Star,
  RotateCcw,
} from "lucide-react";

interface LessonStep {
  title: string;
  description: string;
  mediaType: "video" | "image";
  mediaUrl: string;
}

interface LessonData {
  lessonTitle: string;
  steps: LessonStep[];
}

interface LessonPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  lessonData: LessonData;
}

export default function LessonPlayer({
  isOpen,
  onClose,
  lessonData,
}: LessonPlayerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);

  const progress = ((currentStep + 1) / lessonData.steps.length) * 100;
  const isLastStep = currentStep === lessonData.steps.length - 1;
  const isFirstStep = currentStep === 0;

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setIsCompleted(false);
      setIsPlaying(false);
    }
  }, [isOpen]);

  // Auto-play video when step changes
  useEffect(() => {
    if (videoRef && lessonData.steps[currentStep]?.mediaType === "video") {
      videoRef.load();
      setIsPlaying(false);
    }
  }, [currentStep, videoRef]);

  const handleNext = () => {
    if (isLastStep) {
      setIsCompleted(true);
    } else {
      setCurrentStep(currentStep + 1);
      setIsPlaying(false);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setIsPlaying(false);
    }
  };

  const handlePlayPause = () => {
    if (videoRef) {
      if (isPlaying) {
        videoRef.pause();
      } else {
        videoRef.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setIsCompleted(false);
    setIsPlaying(false);
  };

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex);
    setIsCompleted(false);
    setIsPlaying(false);
  };

  const currentStepData = lessonData.steps[currentStep];

  if (!currentStepData && !isCompleted) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[90vh] p-0 overflow-hidden bg-gradient-to-br from-islamic-green-50 to-islamic-cream">
        <div className="flex flex-col h-full">
          {/* Header */}
          <DialogHeader className="p-6 pb-4 border-b border-islamic-green-200">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <DialogTitle className="text-2xl font-bold text-islamic-green-800 mb-2">
                  {lessonData.lessonTitle}
                </DialogTitle>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-islamic-green-600">
                    <span>
                      Step{" "}
                      {isCompleted ? lessonData.steps.length : currentStep + 1}{" "}
                      of {lessonData.steps.length}
                    </span>
                    <span>{Math.round(progress)}% Complete</span>
                  </div>
                  <Progress
                    value={progress}
                    className="w-full h-2 bg-islamic-green-100"
                  />
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="ml-4 text-islamic-green-600 hover:text-islamic-green-700 hover:bg-islamic-green-100"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </DialogHeader>

          {/* Main Content */}
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Media Section */}
            <div className="flex-1 bg-islamic-green-900 relative flex items-center justify-center min-h-[300px]">
              {!isCompleted ? (
                <>
                  {currentStepData.mediaType === "video" ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <video
                        ref={setVideoRef}
                        className="max-w-full max-h-full object-contain"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
                        poster={`${currentStepData.mediaUrl}-poster.jpg`}
                      >
                        <source
                          src={currentStepData.mediaUrl}
                          type="video/mp4"
                        />
                        Your browser does not support the video tag.
                      </video>

                      {/* Video Controls Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Button
                          size="lg"
                          onClick={handlePlayPause}
                          className="bg-islamic-white/20 hover:bg-islamic-white/30 backdrop-blur-sm border-2 border-white/50 rounded-full w-16 h-16"
                        >
                          {isPlaying ? (
                            <Pause className="w-8 h-8 text-white" />
                          ) : (
                            <Play className="w-8 h-8 text-white ml-1" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={currentStepData.mediaUrl}
                      alt={currentStepData.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  )}
                </>
              ) : (
                /* Completion Screen */
                <div className="text-center text-white p-8">
                  <div className="mb-6">
                    <CheckCircle className="w-24 h-24 mx-auto text-islamic-gold-400 mb-4" />
                    <h2 className="text-3xl font-bold mb-2">Excellent Work!</h2>
                    <p className="text-xl text-islamic-green-100">
                      You've completed this lesson. Well done!
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-6 h-6 text-islamic-gold-400 fill-current"
                      />
                    ))}
                  </div>

                  <div className="space-x-4">
                    <Button
                      onClick={handleRestart}
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-islamic-green-800"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Restart Lesson
                    </Button>
                    <Button
                      onClick={onClose}
                      className="bg-islamic-gold-500 hover:bg-islamic-gold-600 text-white"
                    >
                      Continue Learning
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Content Panel */}
            <div className="w-full lg:w-96 bg-islamic-white border-l border-islamic-green-200 flex flex-col">
              {!isCompleted ? (
                <>
                  {/* Step Content */}
                  <div className="flex-1 p-6">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-islamic-green-800 mb-3">
                        {currentStepData.title}
                      </h3>
                      <p className="text-islamic-green-600 leading-relaxed">
                        {currentStepData.description}
                      </p>
                    </div>

                    {/* Step Indicators */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-islamic-green-700 mb-3">
                        Lesson Steps
                      </h4>
                      {lessonData.steps.map((step, index) => (
                        <button
                          key={index}
                          onClick={() => handleStepClick(index)}
                          className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                            index === currentStep
                              ? "bg-islamic-green-100 border-islamic-green-300 border-2"
                              : index < currentStep
                                ? "bg-islamic-green-50 border-islamic-green-200 border"
                                : "bg-gray-50 border-gray-200 border hover:bg-islamic-green-50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                index < currentStep
                                  ? "bg-islamic-green-500 text-white"
                                  : index === currentStep
                                    ? "bg-islamic-green-200 text-islamic-green-800"
                                    : "bg-gray-200 text-gray-600"
                              }`}
                            >
                              {index < currentStep ? (
                                <CheckCircle className="w-4 h-4" />
                              ) : (
                                index + 1
                              )}
                            </div>
                            <span
                              className={`text-sm font-medium ${
                                index === currentStep
                                  ? "text-islamic-green-800"
                                  : "text-islamic-green-600"
                              }`}
                            >
                              {step.title}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="p-6 border-t border-islamic-green-200">
                    <div className="flex justify-between gap-4">
                      <Button
                        onClick={handlePrevious}
                        disabled={isFirstStep}
                        variant="outline"
                        className="flex-1 border-islamic-green-300 text-islamic-green-700 hover:bg-islamic-green-50 disabled:opacity-50"
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button
                        onClick={handleNext}
                        className="flex-1 bg-islamic-green-500 hover:bg-islamic-green-600 text-white"
                      >
                        {isLastStep ? "Complete" : "Next"}
                        {!isLastStep && (
                          <ChevronRight className="w-4 h-4 ml-2" />
                        )}
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                /* Completion Side Panel */
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-islamic-green-800 mb-4">
                    Lesson Summary
                  </h3>
                  <div className="space-y-3">
                    {lessonData.steps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2 bg-islamic-green-50 rounded-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-islamic-green-500" />
                        <span className="text-sm text-islamic-green-700">
                          {step.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
