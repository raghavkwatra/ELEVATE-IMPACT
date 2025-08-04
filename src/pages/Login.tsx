import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Target } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - just navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden lg:block space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              FundRaise Hub
            </h1>
            <p className="text-xl text-muted-foreground">
              Track your donations, unlock rewards, and make a difference as an intern.
            </p>
          </div>
          
          <div className="grid gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-card shadow-card">
              <DollarSign className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-semibold">Track Donations</h3>
                <p className="text-sm text-muted-foreground">Monitor your fundraising progress</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-card shadow-card">
              <Users className="h-8 w-8 text-secondary" />
              <div>
                <h3 className="font-semibold">Referral System</h3>
                <p className="text-sm text-muted-foreground">Share your unique code and earn more</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-card shadow-card">
              <Target className="h-8 w-8 text-accent" />
              <div>
                <h3 className="font-semibold">Unlock Rewards</h3>
                <p className="text-sm text-muted-foreground">Achieve milestones and earn prizes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Login form */}
        <Card className="w-full max-w-md mx-auto shadow-card">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
            <CardDescription>
              Sign in to your FundRaise Hub account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" variant="gradient">
                Sign In
              </Button>
            </form>
            
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Don't have an account? </span>
              <Link to="/signup" className="text-primary hover:underline font-medium">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;