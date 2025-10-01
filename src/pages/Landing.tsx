import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, FileCheck, TrendingUp, Clock, Sparkles, Zap, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-approval.jpg";
import analysisImage from "@/assets/feature-analysis.jpg";
import dashboardImage from "@/assets/feature-dashboard.jpg";
import collaborationImage from "@/assets/feature-collaboration.jpg";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative floating elements */}
      <div className="absolute top-20 left-10 text-primary/20 animate-bounce" style={{ animationDuration: '3s' }}>
        <Sparkles className="h-12 w-12" />
      </div>
      <div className="absolute top-40 right-20 text-primary/20 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
        <Zap className="h-10 w-10" />
      </div>
      <div className="absolute bottom-40 left-20 text-primary/20 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
        <Target className="h-14 w-14" />
      </div>
      <div className="absolute bottom-20 right-40 text-primary/20 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
        <Shield className="h-12 w-12" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-card/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-primary" />
            <h1 className="text-lg font-bold text-foreground">UGC/AICTE Portal</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How it Works</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/login")}>Log in</Button>
            <Button onClick={() => navigate("/register")}>Signup</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight">
                The better way to<br />
                <span className="text-foreground">manage approvals</span>
              </h2>
              <p className="text-lg md:text-xl mb-10 max-w-2xl text-muted-foreground">
                A fully customisable institutional approval experience for UGC/AICTE officers and institutions.
              </p>
              <Button size="lg" className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all" onClick={() => navigate("/register")}>
                Get started
              </Button>
            </div>
            <div className="relative animate-fade-in">
              <img 
                src={heroImage} 
                alt="Modern institutional approval workflow" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-foreground">Key Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader>
                <FileCheck className="h-12 w-12 text-primary mb-3" />
                <CardTitle className="text-xl">Document Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  AI-powered document verification checks completeness and sufficiency automatically
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-3" />
                <CardTitle className="text-xl">Performance Scoring</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Comprehensive analysis of NAAC, NIRF rankings, placements, and institutional performance
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-3" />
                <CardTitle className="text-xl">Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Intelligent flagging of missing documents, data inconsistencies, and compliance issues
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-3" />
                <CardTitle className="text-xl">Fast Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Reduce approval time from weeks to days with automated reviews and smart dashboards
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-foreground">How It Works</h3>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="order-2 lg:order-1">
              <img 
                src={analysisImage} 
                alt="Document analysis visualization" 
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-md">
                  1
                </div>
                <div>
                  <h4 className="text-2xl font-semibold mb-3 text-foreground">Institution Submission</h4>
                  <p className="text-muted-foreground text-lg">
                    Institutions register and submit their data, documents, and performance metrics through a simple digital interface
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-md">
                  2
                </div>
                <div>
                  <h4 className="text-2xl font-semibold mb-3 text-foreground">AI Analysis</h4>
                  <p className="text-muted-foreground text-lg">
                    Our AI engine analyzes documents, validates data, generates performance scores, and identifies any issues or missing information
                  </p>
                </div>
              </div>
            </div>
            <div>
              <img 
                src={dashboardImage} 
                alt="Performance dashboard with metrics" 
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src={collaborationImage} 
                alt="Officers reviewing applications" 
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-md">
                  3
                </div>
                <div>
                  <h4 className="text-2xl font-semibold mb-3 text-foreground">Officer Review</h4>
                  <p className="text-muted-foreground text-lg">
                    Officers access comprehensive dashboards with AI insights, performance charts, and recommendations to make informed decisions quickly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t py-12 bg-card/50">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p className="text-sm">&copy; 2025 UGC/AICTE Approval Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;