import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Mail,
  MapPin,
  Globe,
  Edit3,
  LogOut,
  CheckCircle,
  Award,
  Eye,
  BookOpen,
  HelpCircle,
  Shield,
  Settings,
  Users,
  Flag,
  UserPlus,
  FileText,
} from "lucide-react";

// Mock user data - in real app this would come from authentication/API
const mockUserData = {
  role: "certified_volunteer", // "user" | "certified_volunteer" | "admin"
  displayName: "Fatima Al-Zahra",
  email: "fatima.alzahra@example.com",
  gender: "Female",
  location: "Amman, Jordan",
  language: "Arabic",
  certificate: {
    institution: "Al-Azhar University",
    title: "Islamic Studies Certification",
    hasDocument: true,
  },
  bio: "Dedicated Islamic educator with 5 years of experience in Quranic studies and Islamic jurisprudence. Passionate about helping others learn and grow in their faith.",
  languagesSpoken: ["Arabic", "English", "Urdu"],
  savedLessons: 12,
  savedQuestions: 8,
};

export default function Profile() {
  const [user] = useState(mockUserData);

  const handleEditProfile = () => {
    console.log("Edit profile clicked");
  };

  const handleLogOut = () => {
    console.log("Log out clicked");
  };

  const handleViewCertificate = () => {
    console.log("View certificate clicked");
  };

  const handleAdminDashboard = () => {
    console.log("Go to admin dashboard clicked");
  };

  const CommonSection = () => (
    <Card className="bg-islamic-white border-islamic-green-200 shadow-lg">
      <CardContent className="pt-6">
        {/* User Info */}
        <div className="text-center mb-6">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-islamic-green-500 to-islamic-green-600 rounded-full flex items-center justify-center shadow-lg">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-islamic-green-800 mb-2">
            {user.displayName}
          </h1>
          <div className="space-y-2 text-islamic-green-600">
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              <span className="text-sm">{user.email}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">
                {user.gender} • {user.location}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Globe className="w-4 h-4" />
              <span className="text-sm">{user.language}</span>
            </div>
          </div>
        </div>

        <Separator className="my-6 bg-islamic-green-100" />

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            onClick={handleEditProfile}
            variant="outline"
            className="h-12 border-islamic-green-300 text-islamic-green-700 hover:bg-islamic-green-50 hover:border-islamic-green-400"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
          <Button
            onClick={handleLogOut}
            variant="outline"
            className="h-12 border-red-300 text-red-700 hover:bg-red-50 hover:border-red-400"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const CertifiedVolunteerSection = () => (
    <div className="space-y-6">
      {/* Badge */}
      <Card className="bg-gradient-to-r from-islamic-green-50 to-islamic-gold-50 border-islamic-green-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-center gap-3">
            <CheckCircle className="w-6 h-6 text-islamic-green-600" />
            <Badge className="bg-islamic-green-500 text-white px-4 py-2 text-base font-semibold">
              ✅ Certified Muslim Volunteer
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Certificate Section */}
      <Card className="bg-islamic-white border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Certification Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-islamic-green-700">
              Institution
            </label>
            <p className="text-islamic-green-600">
              {user.certificate.institution}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-islamic-green-700">
              Certificate Title
            </label>
            <p className="text-islamic-green-600">{user.certificate.title}</p>
          </div>
          {user.certificate.hasDocument && (
            <Button
              onClick={handleViewCertificate}
              className="bg-islamic-green-500 hover:bg-islamic-green-600 text-white"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Certificate
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Bio Section */}
      <Card className="bg-islamic-white border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Islamic Background
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-islamic-green-600 leading-relaxed">{user.bio}</p>
        </CardContent>
      </Card>

      {/* Languages Section */}
      <Card className="bg-islamic-white border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Languages Spoken
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {user.languagesSpoken.map((language, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-islamic-green-100 text-islamic-green-700 px-3 py-1"
              >
                {language}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const AdminSection = () => (
    <Card className="bg-gradient-to-r from-islamic-gold-50 to-islamic-green-50 border-islamic-gold-300 shadow-lg">
      <CardHeader>
        <CardTitle className="text-islamic-green-800 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Admin Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={handleAdminDashboard}
          className="w-full h-12 bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 hover:from-islamic-green-600 hover:to-islamic-green-700 text-white font-semibold"
        >
          <Settings className="w-4 h-4 mr-2" />
          Go to Admin Dashboard
        </Button>

        <Separator className="bg-islamic-green-200" />

        <div className="space-y-3">
          <h4 className="font-semibold text-islamic-green-800">
            Quick Actions:
          </h4>
          <div className="grid grid-cols-1 gap-2">
            <button className="flex items-center gap-3 p-3 text-left hover:bg-islamic-green-50 rounded-lg transition-colors text-islamic-green-700">
              <Users className="w-4 h-4" />
              View Volunteers
            </button>
            <button className="flex items-center gap-3 p-3 text-left hover:bg-islamic-green-50 rounded-lg transition-colors text-islamic-green-700">
              <Flag className="w-4 h-4" />
              Review Flags
            </button>
            <button className="flex items-center gap-3 p-3 text-left hover:bg-islamic-green-50 rounded-lg transition-colors text-islamic-green-700">
              <UserPlus className="w-4 h-4" />
              Promote Users
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const SavedContentSection = () => (
    <Card className="bg-islamic-white border-islamic-green-200 shadow-lg">
      <CardHeader>
        <CardTitle className="text-islamic-green-800">Saved Content</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-islamic-green-50 rounded-xl border border-islamic-green-100 hover:bg-islamic-green-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-6 h-6 text-islamic-green-600" />
              <h3 className="font-semibold text-islamic-green-800">
                Saved Lessons
              </h3>
            </div>
            <p className="text-2xl font-bold text-islamic-green-700">
              {user.savedLessons}
            </p>
            <p className="text-sm text-islamic-green-600">lessons saved</p>
          </div>

          <div className="p-4 bg-islamic-gold-50 rounded-xl border border-islamic-gold-100 hover:bg-islamic-gold-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-2">
              <HelpCircle className="w-6 h-6 text-islamic-gold-600" />
              <h3 className="font-semibold text-islamic-green-800">
                My Questions
              </h3>
            </div>
            <p className="text-2xl font-bold text-islamic-gold-700">
              {user.savedQuestions}
            </p>
            <p className="text-sm text-islamic-gold-600">questions asked</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-islamic-green-800 mb-2">
          Profile
        </h1>
        <p className="text-islamic-green-600">
          Manage your account and preferences
        </p>
      </div>

      {/* Layout: Single column on mobile, two columns on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <CommonSection />

          {user.role === "admin" && <AdminSection />}

          {(user.role === "user" || user.role === "certified_volunteer") && (
            <SavedContentSection />
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {user.role === "certified_volunteer" && <CertifiedVolunteerSection />}

          {user.role === "admin" && (
            <div className="space-y-6">
              <CertifiedVolunteerSection />
              <SavedContentSection />
            </div>
          )}
        </div>
      </div>

      {/* Footer Quote */}
      <div className="text-center mt-12 pt-8 border-t border-islamic-green-200">
        <p className="text-islamic-green-600 text-sm italic">
          "And those who believe and do righteous deeds - no fear shall they
          have, nor shall they grieve."
        </p>
        <p className="text-islamic-green-500 text-xs mt-1 font-medium">
          - Quran 2:62
        </p>
      </div>
    </div>
  );
}
