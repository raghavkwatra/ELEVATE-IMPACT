import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Crown, Medal, Trophy, TrendingUp } from "lucide-react";

// Mock leaderboard data
const mockLeaderboard = [
  { 
    id: 1, 
    name: "Sarah Chen", 
    totalRaised: 4750, 
    referrals: 18, 
    company: "TechCorp",
    trend: "up"
  },
  { 
    id: 2, 
    name: "Marcus Rodriguez", 
    totalRaised: 3920, 
    referrals: 15, 
    company: "InnovateLab",
    trend: "up"
  },
  { 
    id: 3, 
    name: "Alex Johnson", 
    totalRaised: 2840, 
    referrals: 12, 
    company: "Company Inc",
    trend: "same"
  },
  { 
    id: 4, 
    name: "Emily Davis", 
    totalRaised: 2650, 
    referrals: 11, 
    company: "StartupHub",
    trend: "down"
  },
  { 
    id: 5, 
    name: "James Wilson", 
    totalRaised: 2100, 
    referrals: 9, 
    company: "DevStudio",
    trend: "up"
  },
  { 
    id: 6, 
    name: "Lisa Park", 
    totalRaised: 1980, 
    referrals: 8, 
    company: "CloudCorp",
    trend: "up"
  },
  { 
    id: 7, 
    name: "David Kim", 
    totalRaised: 1750, 
    referrals: 7, 
    company: "DataTech",
    trend: "same"
  },
  { 
    id: 8, 
    name: "Anna Thompson", 
    totalRaised: 1620, 
    referrals: 6, 
    company: "GrowthLab",
    trend: "down"
  }
];

const Leaderboard = () => {
  const navigate = useNavigate();
  const [leaderboard] = useState(mockLeaderboard);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Trophy className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border-yellow-500/20";
      case 2:
        return "bg-gradient-to-r from-gray-400/10 to-gray-500/10 border-gray-400/20";
      case 3:
        return "bg-gradient-to-r from-amber-600/10 to-amber-700/10 border-amber-600/20";
      default:
        return "bg-card border-border";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "down":
        return <TrendingUp className="h-4 w-4 text-destructive rotate-180" />;
      default:
        return <div className="w-4 h-1 bg-muted-foreground rounded" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl">Leaderboard</h1>
                <p className="text-sm text-muted-foreground">Top fundraising interns</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    ${leaderboard.reduce((sum, user) => sum + user.totalRaised, 0).toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Raised</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{leaderboard.length}</p>
                  <p className="text-sm text-muted-foreground">Active Fundraisers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
                  <Medal className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    ${Math.round(leaderboard.reduce((sum, user) => sum + user.totalRaised, 0) / leaderboard.length).toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Average Raised</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-accent" />
              Top Fundraisers
            </CardTitle>
            <CardDescription>
              Rankings based on total donations raised
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboard.map((user, index) => {
                const rank = index + 1;
                const isCurrentUser = user.name === "Alex Johnson";
                
                return (
                  <div
                    key={user.id}
                    className={`p-4 rounded-lg border transition-all duration-300 hover:shadow-md ${
                      getRankColor(rank)
                    } ${isCurrentUser ? "ring-2 ring-primary/50" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10">
                          {getRankIcon(rank)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{user.name}</h4>
                            {isCurrentUser && (
                              <Badge variant="outline" className="text-xs">You</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{user.company}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="font-bold text-lg">
                            ${user.totalRaised.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {user.referrals} referrals
                          </p>
                        </div>
                        <div className="flex items-center">
                          {getTrendIcon(user.trend)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Leaderboard;