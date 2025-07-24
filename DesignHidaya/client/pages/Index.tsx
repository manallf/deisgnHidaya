import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Eye, EyeOff, Globe, Star, Moon } from "lucide-react";

export default function Index() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [language, setLanguage] = useState("en");
  const [userType, setUserType] = useState("regular");

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(isSignIn ? "Sign in" : "Register", formData);
    // Simulate successful authentication - redirect to home
    window.location.href = "/home";
  };

  const IslamicPattern = () => (
    <div className="absolute inset-0 opacity-5">
      <svg
        width="100%"
        height="100%"
        className="fill-current text-islamic-green-600"
      >
        <defs>
          <pattern
            id="islamic-pattern"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="20" cy="20" r="2" />
            <path
              d="M10 10 L30 30 M30 10 L10 30"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
      </svg>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50 relative overflow-hidden">
      <IslamicPattern />

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-islamic-green-200 opacity-20">
        <Star size={24} />
      </div>
      <div className="absolute top-20 right-16 text-islamic-gold-300 opacity-30">
        <Moon size={32} />
      </div>
      <div className="absolute bottom-20 left-20 text-islamic-green-300 opacity-25">
        <Star size={20} />
      </div>
      <div className="absolute bottom-32 right-10 text-islamic-gold-200 opacity-20">
        <Moon size={28} />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-4 bg-gradient-to-br from-islamic-green-500 to-islamic-green-600 rounded-2xl shadow-lg">
              <Moon
                className="w-10 h-10 text-islamic-white"
                fill="currentColor"
              />
            </div>
            <h1 className="text-4xl font-bold text-islamic-green-800 mb-2">
              Hidaya
            </h1>
            <p className="text-islamic-green-600 font-medium">
              هداية - Guidance in Faith
            </p>
          </div>

          <Card className="bg-islamic-white/80 backdrop-blur-sm border-islamic-green-200 shadow-xl">
            <CardHeader className="pb-4">
              {/* Language Selector */}
              <div className="flex justify-end mb-4">
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-32 h-9 border-islamic-green-200 focus:ring-islamic-green-500">
                    <Globe className="w-4 h-4 mr-2 text-islamic-green-600" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="ar">العربية</SelectItem>
                    <SelectItem value="ur">اردو</SelectItem>
                    <SelectItem value="tr">Türkçe</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Toggle Buttons */}
              <div className="flex bg-islamic-green-50 rounded-xl p-1 mb-4">
                <button
                  onClick={() => setIsSignIn(true)}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                    isSignIn
                      ? "bg-islamic-green-500 text-white shadow-md"
                      : "text-islamic-green-600 hover:bg-islamic-green-100"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignIn(false)}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                    !isSignIn
                      ? "bg-islamic-green-500 text-white shadow-md"
                      : "text-islamic-green-600 hover:bg-islamic-green-100"
                  }`}
                >
                  Register
                </button>
              </div>

              {/* User Type Selector */}
              <div className="space-y-2 mb-6">
                <Label className="text-islamic-green-700 font-medium">
                  Account Type
                </Label>
                <Select value={userType} onValueChange={setUserType}>
                  <SelectTrigger className="h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="regular">Regular User</SelectItem>
                    <SelectItem value="volunteer">Volunteer</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Field (Register only) */}
                {!isSignIn && (
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-islamic-green-700 font-medium"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                )}

                {/* Username Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="username"
                    className="text-islamic-green-700 font-medium"
                  >
                    Username
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    value={formData.username}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    className="h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500"
                    placeholder="Enter your username"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-islamic-green-700 font-medium"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-islamic-green-700 font-medium"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      className="h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500 pr-12"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-islamic-green-600 hover:text-islamic-green-700"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Field (Register only) */}
                {!isSignIn && (
                  <div className="space-y-2">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-islamic-green-700 font-medium"
                    >
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          handleInputChange("confirmPassword", e.target.value)
                        }
                        className="h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500 pr-12"
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-islamic-green-600 hover:text-islamic-green-700"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 hover:from-islamic-green-600 hover:to-islamic-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  {isSignIn
                    ? `Sign In as ${userType === "regular" ? "User" : userType.charAt(0).toUpperCase() + userType.slice(1)}`
                    : `Create ${userType === "regular" ? "User" : userType.charAt(0).toUpperCase() + userType.slice(1)} Account`}
                </Button>

                {/* Toggle Link */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSignIn(!isSignIn)}
                    className="text-islamic-green-600 hover:text-islamic-green-700 font-medium text-sm transition-colors"
                  >
                    {isSignIn
                      ? "Don't have an account? Register"
                      : "Already have an account? Sign In"}
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-islamic-green-600 text-sm">
              "And it is He who sends down rain from heaven, and We produce
              thereby the vegetation of every kind."
            </p>
            <p className="text-islamic-green-500 text-xs mt-1 font-medium">
              - Quran 6:99
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
