import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DataTable, StatusBadge, Column, FilterOption, Action } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import {
  Eye,
  Check,
  X,
  Flag,
  MessageSquare,
  BarChart3,
  Shield,
  AlertTriangle,
  Clock,
} from "lucide-react";

interface FlagData {
  flagId: string;
  itemId: string;
  itemType: "question" | "answer";
  reportedBy: string;
  reason: string;
  status: "pending" | "resolved" | "dismissed";
  createdAt: string;
  itemContent?: string;
  itemAuthor?: string;
}

export default function AdminFlags() {
  const [currentView, setCurrentView] = useState<"questions" | "answers">("questions");
  const [selectedFlag, setSelectedFlag] = useState<FlagData | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const { toast } = useToast();

  // Mock data for flags
  const flags: FlagData[] = [
    {
      flagId: "FLAG001",
      itemId: "Q123",
      itemType: "question",
      reportedBy: "user@example.com",
      reason: "This question contains inappropriate language and offensive content that violates community guidelines.",
      status: "pending",
      createdAt: "2024-06-20T10:30:00Z",
      itemContent: "Is music haram in Islam? Some people say it's forbidden but I listen to music all the time.",
      itemAuthor: "Omar Khan",
    },
    {
      flagId: "FLAG002",
      itemId: "Q124",
      itemType: "question",
      reportedBy: "moderator@hidaya.com",
      reason: "Spam content - same question posted multiple times by the same user.",
      status: "resolved",
      createdAt: "2024-06-19T15:45:00Z",
      itemContent: "How to perform wudu correctly?",
      itemAuthor: "Ahmad Hassan",
    },
    {
      flagId: "FLAG003",
      itemId: "Q125",
      itemType: "question",
      reportedBy: "volunteer@hidaya.com",
      reason: "Question contains misinformation about Islamic practices that could mislead users.",
      status: "pending",
      createdAt: "2024-06-18T20:15:00Z",
      itemContent: "Can I pray while listening to music?",
      itemAuthor: "Fatima Al-Zahra",
    },
    {
      flagId: "FLAG004",
      itemId: "A001",
      itemType: "answer",
      reportedBy: "user2@example.com",
      reason: "Answer provides incorrect religious guidance that contradicts established Islamic teachings.",
      status: "pending",
      createdAt: "2024-06-17T09:20:00Z",
      itemContent: "Yes, you can pray while listening to music, it's completely fine and doesn't affect your prayer.",
      itemAuthor: "Unknown Volunteer",
    },
    {
      flagId: "FLAG005",
      itemId: "A002",
      itemType: "answer",
      reportedBy: "imam@mosque.org",
      reason: "Answer contains hate speech and discriminatory language against certain groups.",
      status: "resolved",
      createdAt: "2024-06-16T14:10:00Z",
      itemContent: "The correct way to perform ablution is...",
      itemAuthor: "Certified Imam",
    },
    {
      flagId: "FLAG006",
      itemId: "A003",
      itemType: "answer",
      reportedBy: "admin@hidaya.com",
      reason: "Plagiarized content copied from external sources without attribution.",
      status: "dismissed",
      createdAt: "2024-06-15T11:30:00Z",
      itemContent: "Prayer times vary by location and season...",
      itemAuthor: "Scholar Ahmad",
    },
  ];

  // Filter flags by current view
  const filteredFlags = flags.filter(flag => flag.itemType === currentView.slice(0, -1) as "question" | "answer");

  // Table column configurations
  const flagColumns: Column[] = [
    {
      key: "flagId",
      label: "Flag ID",
      sortable: true,
      render: (value) => (
        <span className="font-mono text-sm font-medium">{value}</span>
      ),
    },
    {
      key: "itemId",
      label: "Item ID",
      sortable: true,
      render: (value) => (
        <span className="font-mono text-sm">{value}</span>
      ),
    },
    {
      key: "reportedBy",
      label: "Reported By",
      sortable: true,
      render: (value) => (
        <span className="text-sm">{value}</span>
      ),
    },
    {
      key: "reason",
      label: "Reason",
      render: (value) => (
        <div className="max-w-md">
          <p className="text-sm line-clamp-2">{value}</p>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (value) => {
        let variant: "default" | "success" | "warning" | "destructive" = "default";
        if (value === "resolved") variant = "success";
        else if (value === "pending") variant = "warning";
        else if (value === "dismissed") variant = "destructive";
        
        return <StatusBadge status={value} variant={variant} />;
      },
    },
    {
      key: "createdAt",
      label: "Created At",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ];

  // Filter options
  const flagFilters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "pending", label: "Pending" },
        { value: "resolved", label: "Resolved" },
        { value: "dismissed", label: "Dismissed" },
      ],
    },
  ];

  // Action configurations
  const flagActions: Action[] = [
    {
      label: "View Details",
      icon: Eye,
      onClick: (flag) => {
        setSelectedFlag(flag);
        setIsViewDialogOpen(true);
      },
    },
    {
      label: "Approve Resolution",
      icon: Check,
      onClick: (flag) => {
        toast({
          title: "Flag resolved",
          description: `Flag ${flag.flagId} has been marked as resolved.`,
        });
      },
      variant: "default",
    },
    {
      label: "Dismiss Flag",
      icon: X,
      onClick: (flag) => {
        toast({
          title: "Flag dismissed",
          description: `Flag ${flag.flagId} has been dismissed.`,
          variant: "destructive",
        });
      },
      variant: "destructive",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">Flags / Reports</h1>
          <p className="text-islamic-green-600 mt-1">
            Review and moderate user-reported content
          </p>
        </div>
        <Button size="sm" className="bg-islamic-green-600 hover:bg-islamic-green-700">
          <BarChart3 className="h-4 w-4 mr-2" />
          View Analytics
        </Button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={currentView === "questions" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("questions")}
          className={currentView === "questions" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          Questions ({flags.filter(f => f.itemType === "question").length})
        </Button>
        <Button
          variant={currentView === "answers" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("answers")}
          className={currentView === "answers" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          Answers ({flags.filter(f => f.itemType === "answer").length})
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Flag className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Flags</p>
              <p className="text-2xl font-bold text-islamic-green-800">{flags.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {flags.filter(f => f.status === "pending").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Shield className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Resolved</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {flags.filter(f => f.status === "resolved").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <AlertTriangle className="h-8 w-8 text-gray-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Dismissed</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {flags.filter(f => f.status === "dismissed").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">
            {currentView === "questions" ? "Question Flags" : "Answer Flags"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredFlags}
            columns={flagColumns}
            searchPlaceholder={`Search ${currentView} flags...`}
            searchKeys={["flagId", "itemId", "reportedBy", "reason"]}
            filters={flagFilters}
            actions={flagActions}
            pageSize={10}
          />
        </CardContent>
      </Card>

      {/* View Flag Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Flag Details</DialogTitle>
            <DialogDescription>
              Review the details of this content moderation flag
            </DialogDescription>
          </DialogHeader>
          {selectedFlag && (
            <div className="space-y-6">
              {/* Flag Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-islamic-green-800">Flag Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Flag ID:</span>
                      <span className="ml-2 font-mono">{selectedFlag.flagId}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Item ID:</span>
                      <span className="ml-2 font-mono">{selectedFlag.itemId}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Item Type:</span>
                      <Badge variant="outline" className="ml-2">
                        {selectedFlag.itemType}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Status:</span>
                      <StatusBadge 
                        status={selectedFlag.status} 
                        variant={
                          selectedFlag.status === "resolved" ? "success" :
                          selectedFlag.status === "pending" ? "warning" : "destructive"
                        }
                        className="ml-2"
                      />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Reported By:</span>
                      <span className="ml-2">{selectedFlag.reportedBy}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Created:</span>
                      <span className="ml-2">{new Date(selectedFlag.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-islamic-green-800">Flagged Content</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Author:</span>
                      <span className="ml-2">{selectedFlag.itemAuthor}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Content:</span>
                      <div className="mt-2 p-3 bg-white border rounded text-sm">
                        {selectedFlag.itemContent}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Report Reason */}
              <div className="space-y-2">
                <h3 className="font-semibold text-islamic-green-800">Report Reason</h3>
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                  <p className="text-sm text-red-800">{selectedFlag.reason}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={() => {
                    toast({
                      title: "Flag resolved",
                      description: `Flag ${selectedFlag.flagId} has been marked as resolved.`,
                    });
                    setIsViewDialogOpen(false);
                  }}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Resolve Flag
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Flag dismissed",
                      description: `Flag ${selectedFlag.flagId} has been dismissed.`,
                      variant: "destructive",
                    });
                    setIsViewDialogOpen(false);
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  Dismiss Flag
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    toast({
                      title: "Content removed",
                      description: `Content ${selectedFlag.itemId} has been removed and flag resolved.`,
                    });
                    setIsViewDialogOpen(false);
                  }}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Remove Content
                </Button>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
