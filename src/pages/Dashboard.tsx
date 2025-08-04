import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  Users, 
  Trophy, 
  Copy, 
  Target,
  TrendingUp,
  Gift,
  LogOut,
  BarChart3
} from "lucide-react";
import { toast } from "sonner";

// Mock data
const mockUser = {
  name: "Alex Johnson",
  email: "alex.johnson@company.com",
  referralCode: "alexj2025",
  totalRaised: 2840,
  goal: 5000,
  referrals: 12,
  rank: 3
};

const mockRewards = [
  { id: 1, title: "First Donation", description: "Made your first donation", unlocked: true, icon: "🎯" },
  { id: 2, title: "Team Player", description: "Referred 5+ colleagues", unlocked: true, icon: "👥" },
  { id: 3, title: "Fundraising Star", description: "Raised $2000+", unlocked: true, icon: "⭐" },
  { id: 4, title: "Goal Crusher", description: "Reached 50% of goal", unlocked: true, icon: "🚀" },
  { id: 5, title: "Champion", description: "Raised $5000+", unlocked: false, icon: "🏆" },
  { id: 6, title: "Legend", description: "Top 3 in leaderboard", unlocked: false, icon: "👑" }
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [user] = useState(mockUser);
  const progressPercentage = (user.totalRaised / user.goal) * 100;

  const copyReferralCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast.success("Referral code copied to clipboard!");
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl">FundRaise Hub</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate("/leaderboard")}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Leaderboard
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Progress Card */}
          <Card className="md:col-span-2 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Fundraising Progress
              </CardTitle>
              <CardDescription>
                Track your journey towards your ${user.goal.toLocaleString()} goal
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">
                    ${user.totalRaised.toLocaleString()}
                  </span>
                  <Badge variant="secondary" className="bg-success/10 text-success">
                    Rank #{user.rank}
                  </Badge>
                </div>
                <Progress value={progressPercentage} className="h-3" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{Math.round(progressPercentage)}% completed</span>
                  <span>${(user.goal - user.totalRaised).toLocaleString()} remaining</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-xl font-bold text-secondary">{user.referrals}</div>
                  <div className="text-sm text-muted-foreground">Referrals</div>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="text-xl font-bold text-accent">
                    ${(user.totalRaised / Math.max(user.referrals, 1)).toFixed(0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Avg per referral</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Referral Card */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-secondary" />
                Referral Code
              </CardTitle>
              <CardDescription>
                Share your code to earn more donations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <code className="flex-1 font-mono text-lg font-bold">
                  {user.referralCode}
                </code>
                <Button size="sm" variant="ghost" onClick={copyReferralCode}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <Button className="w-full" variant="secondary">
                <TrendingUp className="h-4 w-4 mr-2" />
                Share Code
              </Button>
            </CardContent>
          </Card>

          {/* Rewards Section */}
          <Card className="md:col-span-2 lg:col-span-3 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                Rewards & Achievements
              </CardTitle>
              <CardDescription>
                Unlock rewards as you reach fundraising milestones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {mockRewards.map((reward) => (
                  <div
                    key={reward.id}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      reward.unlocked
                        ? "bg-success/5 border-success/20 shadow-sm"
                        : "bg-muted/50 border-muted opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{reward.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm">{reward.title}</h4>
                          {reward.unlocked && (
                            <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20">
                              Unlocked
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {reward.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;