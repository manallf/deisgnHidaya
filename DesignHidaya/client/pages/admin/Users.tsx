import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable, StatusBadge, Column, FilterOption, Action } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import {
  Eye,
  Edit,
  Trash2,
  UserPlus,
  Download,
  Users as UsersIcon,
  Shield,
  Star,
  Check,
  X,
  FileText,
  Video,
} from "lucide-react";

interface User {
  id: string;
  displayName: string;
  email: string;
  role: "user" | "certified_volunteer" | "admin";
  country: string;
  language: string;
  joinedAt: string;
  isActive: boolean;
  questionsAsked: number;
  questionsAnswered?: number;
  rating?: number;
}

interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  country: string;
  languages: string[];
  bio: string;
  status: "pending" | "approved" | "rejected";
  appliedAt: string;
  certificate?: string;
  video?: string;
  knowledgeAnswers: {
    question: string;
    answer: string;
  }[];
}

export default function AdminUsers() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<VolunteerApplication | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isApplicationReviewOpen, setIsApplicationReviewOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [currentView, setCurrentView] = useState<"users" | "volunteers" | "applications">("users");

  const { toast } = useToast();

  // Mock data
  const users: User[] = [
    {
      id: "1",
      displayName: "Ahmad Hassan",
      email: "ahmad.hassan@email.com",
      role: "certified_volunteer",
      country: "Saudi Arabia",
      language: "Arabic",
      joinedAt: "2024-01-15",
      isActive: true,
      questionsAsked: 12,
      questionsAnswered: 245,
      rating: 4.8,
    },
    {
      id: "2",
      displayName: "Fatima Al-Zahra",
      email: "fatima.zahra@email.com",
      role: "user",
      country: "Lebanon",
      language: "Arabic",
      joinedAt: "2024-02-20",
      isActive: true,
      questionsAsked: 8,
    },
    {
      id: "3",
      displayName: "Muhammad Khan",
      email: "muhammad.khan@email.com",
      role: "certified_volunteer",
      country: "Pakistan",
      language: "Urdu",
      joinedAt: "2024-01-10",
      isActive: true,
      questionsAsked: 15,
      questionsAnswered: 189,
      rating: 4.6,
    },
    {
      id: "4",
      displayName: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      role: "user",
      country: "United States",
      language: "English",
      joinedAt: "2024-03-05",
      isActive: true,
      questionsAsked: 22,
    },
    {
      id: "5",
      displayName: "Ali Rahman",
      email: "ali.rahman@email.com",
      role: "admin",
      country: "Malaysia",
      language: "English",
      joinedAt: "2023-12-01",
      isActive: true,
      questionsAsked: 5,
    },
    {
      id: "6",
      displayName: "Omar Ibrahim",
      email: "omar.ibrahim@email.com",
      role: "user",
      country: "Egypt",
      language: "Arabic",
      joinedAt: "2024-04-12",
      isActive: true,
      questionsAsked: 16,
    },
    {
      id: "7",
      displayName: "Zainab Ahmed",
      email: "zainab.ahmed@email.com",
      role: "certified_volunteer",
      country: "Morocco",
      language: "Arabic",
      joinedAt: "2024-02-28",
      isActive: true,
      questionsAsked: 9,
      questionsAnswered: 156,
      rating: 4.7,
    },
    {
      id: "8",
      displayName: "Abdullah Malik",
      email: "abdullah.malik@email.com",
      role: "user",
      country: "Turkey",
      language: "Turkish",
      joinedAt: "2024-05-15",
      isActive: false,
      questionsAsked: 3,
    },
  ];

  const volunteerApplications: VolunteerApplication[] = [
    {
      id: "app1",
      name: "Yasmin Al-Rashid",
      email: "yasmin.rashid@email.com",
      country: "Jordan",
      languages: ["Arabic", "English"],
      bio: "Islamic studies graduate with 5 years teaching experience at local mosque.",
      status: "pending",
      appliedAt: "2024-06-20",
      certificate: "islamic-studies-cert.pdf",
      knowledgeAnswers: [
        {
          question: "What are the five pillars of Islam?",
          answer: "The five pillars are: Shahada (declaration of faith), Salah (prayer), Zakat (charity), Sawm (fasting during Ramadan), and Hajj (pilgrimage to Mecca)."
        },
        {
          question: "Explain the importance of Wudu in Islamic practice.",
          answer: "Wudu is ritual purification required before prayers, involving washing specific parts of the body to achieve spiritual and physical cleanliness."
        },
        {
          question: "What is the significance of the Quran in Islam?",
          answer: "The Quran is the holy book of Islam, believed to be the direct word of Allah revealed to Prophet Muhammad (PBUH) through Angel Gabriel."
        }
      ],
    },
    {
      id: "app2",
      name: "Ibrahim Yusuf",
      email: "ibrahim.yusuf@email.com",
      country: "Nigeria",
      languages: ["English", "Hausa"],
      bio: "Community imam with expertise in Islamic jurisprudence and counseling.",
      status: "pending",
      appliedAt: "2024-06-18",
      video: "application-video.mp4",
      knowledgeAnswers: [
        {
          question: "What are the five pillars of Islam?",
          answer: "Shahada, Salah, Zakat, Sawm, and Hajj - the fundamental acts of worship and faith in Islam."
        },
        {
          question: "Explain the importance of Wudu in Islamic practice.",
          answer: "Wudu is essential for ritual purity, required before prayer, and represents both physical and spiritual cleanliness."
        },
        {
          question: "What is the significance of the Quran in Islam?",
          answer: "The Quran is the final revelation from Allah, preserved in its original form, serving as guidance for all Muslims."
        }
      ],
    },
    {
      id: "app3",
      name: "Mariam Hassan",
      email: "mariam.hassan@email.com",
      country: "Bangladesh",
      languages: ["Bengali", "English", "Arabic"],
      bio: "Islamic scholar specializing in women's issues and family guidance in Islam.",
      status: "approved",
      appliedAt: "2024-06-10",
      certificate: "islamic-certification.pdf",
      knowledgeAnswers: [
        {
          question: "What are the five pillars of Islam?",
          answer: "The five pillars form the foundation of Muslim life: Shahada, Salah, Zakat, Sawm, and Hajj."
        },
        {
          question: "Explain the importance of Wudu in Islamic practice.",
          answer: "Wudu is ritual ablution that purifies the body and soul, making one ready for prayer and worship."
        },
        {
          question: "What is the significance of the Quran in Islam?",
          answer: "The Quran is the literal word of Allah, revealed to guide humanity and preserved unchanged since revelation."
        }
      ],
    },
  ];

  // Table configurations
  const userColumns: Column[] = [
    {
      key: "displayName",
      label: "Name",
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700">
              {row.displayName.split(' ').map((n: string) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{value}</p>
            <p className="text-sm text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      sortable: true,
      render: (value) => {
        const variants = {
          user: "default" as const,
          certified_volunteer: "success" as const,
          admin: "destructive" as const,
        };
        const labels = {
          user: "User",
          certified_volunteer: "Volunteer",
          admin: "Admin",
        };
        return <StatusBadge status={labels[value as keyof typeof labels]} variant={variants[value as keyof typeof variants]} />;
      },
    },
    {
      key: "country",
      label: "Country",
      sortable: true,
    },
    {
      key: "language",
      label: "Language",
      sortable: true,
    },
    {
      key: "joinedAt",
      label: "Joined",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      key: "questionsAsked",
      label: "Activity",
      render: (value, row) => (
        <div className="text-sm">
          <p>Questions: {value}</p>
          {row.questionsAnswered && (
            <p className="text-green-600">Answers: {row.questionsAnswered}</p>
          )}
          {row.rating && (
            <p className="text-yellow-600">Rating: {row.rating}/5</p>
          )}
        </div>
      ),
    },
  ];

  const applicationColumns: Column[] = [
    {
      key: "name",
      label: "Name",
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium">{value}</p>
          <p className="text-sm text-muted-foreground">{row.email}</p>
        </div>
      ),
    },
    {
      key: "country",
      label: "Country",
      sortable: true,
    },
    {
      key: "languages",
      label: "Languages",
      render: (value) => value.join(", "),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (value) => {
        const variants = {
          pending: "warning" as const,
          approved: "success" as const,
          rejected: "destructive" as const,
        };
        return <StatusBadge status={value.charAt(0).toUpperCase() + value.slice(1)} variant={variants[value as keyof typeof variants]} />;
      },
    },
    {
      key: "appliedAt",
      label: "Applied",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ];

  const userFilters: FilterOption[] = [
    {
      key: "role",
      label: "Role",
      options: [
        { value: "user", label: "Users" },
        { value: "certified_volunteer", label: "Volunteers" },
        { value: "admin", label: "Admins" },
      ],
    },
    {
      key: "country",
      label: "Country",
      options: [
        { value: "Saudi Arabia", label: "Saudi Arabia" },
        { value: "Pakistan", label: "Pakistan" },
        { value: "United States", label: "United States" },
        { value: "Lebanon", label: "Lebanon" },
        { value: "Malaysia", label: "Malaysia" },
        { value: "Egypt", label: "Egypt" },
        { value: "Morocco", label: "Morocco" },
        { value: "Turkey", label: "Turkey" },
      ],
    },
    {
      key: "language",
      label: "Language",
      options: [
        { value: "English", label: "English" },
        { value: "Arabic", label: "Arabic" },
        { value: "Urdu", label: "Urdu" },
        { value: "Turkish", label: "Turkish" },
      ],
    },
  ];

  const applicationFilters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "pending", label: "Pending" },
        { value: "approved", label: "Approved" },
        { value: "rejected", label: "Rejected" },
      ],
    },
    {
      key: "country",
      label: "Country",
      options: [
        { value: "Jordan", label: "Jordan" },
        { value: "Nigeria", label: "Nigeria" },
        { value: "Bangladesh", label: "Bangladesh" },
      ],
    },
  ];

  const userActions: Action[] = [
    {
      label: "View Details",
      icon: Eye,
      onClick: (user) => {
        setSelectedUser(user);
        setIsViewDialogOpen(true);
      },
    },
    {
      label: "Edit User",
      icon: Edit,
      onClick: (user) => {
        setSelectedUser(user);
        setIsEditDialogOpen(true);
      },
    },
    {
      label: "Upgrade to Volunteer",
      icon: UserPlus,
      onClick: (user) => {
        toast({
          title: "User upgraded",
          description: `${user.displayName} has been upgraded to volunteer.`,
        });
      },
      show: (user) => user.role === "user",
    },
    {
      label: "Delete User",
      icon: Trash2,
      onClick: (user) => {
        toast({
          title: "User deleted",
          description: `${user.displayName} has been removed.`,
          variant: "destructive",
        });
      },
      variant: "destructive",
    },
  ];

  const applicationActions: Action[] = [
    {
      label: "Review Application",
      icon: Eye,
      onClick: (application) => {
        setSelectedApplication(application);
        setIsApplicationReviewOpen(true);
      },
      show: (app) => app.status === "pending",
    },
  ];

  const handleApproveApplication = () => {
    if (selectedApplication) {
      toast({
        title: "Application approved",
        description: `${selectedApplication.name} has been approved as a volunteer.`,
      });
      setIsApplicationReviewOpen(false);
      setSelectedApplication(null);
    }
  };

  const handleRejectApplication = () => {
    if (selectedApplication && rejectionReason.trim()) {
      toast({
        title: "Application rejected",
        description: `${selectedApplication.name}'s application has been rejected.`,
        variant: "destructive",
      });
      setIsApplicationReviewOpen(false);
      setSelectedApplication(null);
      setRejectionReason("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">User Management</h1>
          <p className="text-islamic-green-600 mt-1">
            Manage all users, volunteers, and administrators
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Users
          </Button>
          <Button size="sm" className="bg-islamic-green-600 hover:bg-islamic-green-700">
            <UserPlus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={currentView === "users" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("users")}
          className={currentView === "users" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          All Users
        </Button>
        <Button
          variant={currentView === "volunteers" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("volunteers")}
          className={currentView === "volunteers" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          Volunteers
        </Button>
        <Button
          variant={currentView === "applications" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("applications")}
          className={currentView === "applications" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          Applications ({volunteerApplications.filter(app => app.status === "pending").length})
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <UsersIcon className="h-8 w-8 text-islamic-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold text-islamic-green-800">{users.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Shield className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Volunteers</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {users.filter(u => u.role === "certified_volunteer").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Star className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Admins</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {users.filter(u => u.role === "admin").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <UsersIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Active Today</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {users.filter(u => u.isActive).length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">Filter Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="user">Users</SelectItem>
                <SelectItem value="certified_volunteer">Volunteers</SelectItem>
                <SelectItem value="admin">Admins</SelectItem>
              </SelectContent>
            </Select>
            <Select value={countryFilter} onValueChange={setCountryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                <SelectItem value="Pakistan">Pakistan</SelectItem>
                <SelectItem value="United States">United States</SelectItem>
                <SelectItem value="Lebanon">Lebanon</SelectItem>
                <SelectItem value="Malaysia">Malaysia</SelectItem>
              </SelectContent>
            </Select>
            <Select value={languageFilter} onValueChange={setLanguageFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Arabic">Arabic</SelectItem>
                <SelectItem value="Urdu">Urdu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">
            Users ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Language</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700">
                            {user.displayName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.displayName}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell>{user.country}</TableCell>
                    <TableCell>{user.language}</TableCell>
                    <TableCell>{new Date(user.joinedAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>Questions: {user.questionsAsked}</p>
                        {user.questionsAnswered && (
                          <p className="text-green-600">Answers: {user.questionsAnswered}</p>
                        )}
                        {user.rating && (
                          <p className="text-yellow-600">Rating: {user.rating}/5</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleViewUser(user)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditUser(user)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit User
                          </DropdownMenuItem>
                          {user.role === "user" && (
                            <DropdownMenuItem onClick={() => handleUpgradeToVolunteer(user)}>
                              <UserPlus className="mr-2 h-4 w-4" />
                              Upgrade to Volunteer
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleDeleteUser(user)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* View User Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>
              View detailed information about this user
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700 text-lg">
                    {selectedUser.displayName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedUser.displayName}</h3>
                  <p className="text-muted-foreground">{selectedUser.email}</p>
                  {getRoleBadge(selectedUser.role)}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Country</label>
                  <p className="text-sm text-muted-foreground">{selectedUser.country}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Language</label>
                  <p className="text-sm text-muted-foreground">{selectedUser.language}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Joined Date</label>
                  <p className="text-sm text-muted-foreground">
                    {new Date(selectedUser.joinedAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">Questions Asked</label>
                  <p className="text-sm text-muted-foreground">{selectedUser.questionsAsked}</p>
                </div>
                {selectedUser.questionsAnswered && (
                  <>
                    <div>
                      <label className="text-sm font-medium">Questions Answered</label>
                      <p className="text-sm text-muted-foreground">{selectedUser.questionsAnswered}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Rating</label>
                      <p className="text-sm text-muted-foreground">{selectedUser.rating}/5</p>
                    </div>
                  </>
                )}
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
