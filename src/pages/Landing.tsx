import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Shield,
  BarChart3,
  Users,
  CheckCircle,
  Sparkles,
  Brain,
  ArrowRight,
  Zap,
  Target
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">VeriAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              How it Works
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => navigate("/login")}
              className="rounded-lg"
            >
              Log in
            </Button>
            <Button
              onClick={() => navigate("/register")}
              className="rounded-lg text-white"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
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

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">
                AI-Powered Intelligence
              </span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight">
              Institutional approvals
              <br />
              <span className="text-primary">with intelligent automation</span>
            </h1>
            <span className="text-lg mt-56 font-medium text-gray-500">Streamline institutional approvals with intelligent automation, real-time analytics, and seamless collaboration</span>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all group text-white"
                onClick={() => navigate("/register")}
              >
                Get Started Free{" "}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />{" "}
              </Button>{" "}
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 rounded-xl"
                onClick={() => navigate("/login")}
              >
                {" "}
                Sign In{" "}
              </Button>{" "}
            </div>
          </div>

          {/* Right Side with Two Photos */}
          <div className="relative flex gap-6 items-center justify-center">
            {/* First Photo */}
            <div className="w-56 h-72 rounded-[3rem] overflow-hidden shadow-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center z-0">
              <img
                src="/boy.png"
                alt="Student 1"
                className="object-cover w-full h-full"
              />
            </div>

            {/* Second Photo */}
            <div className="w-56 h-72 rounded-[3rem] overflow-hidden shadow-xl bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center z-1 absolute left-10 top-1 -rotate-12 ">
              <img
                src="/girl.png"
                alt="Student 2"
                className="object-cover w-full h-full"
              />
            </div>

            {/* Badges */}
            <div className="absolute top-6 left-0 bg-white rounded-full shadow-lg px-4 py-2">
              <span className="font-bold text-primary">2k+</span> Students
            </div>
            <div className="absolute bottom-6 right-0 bg-white rounded-full shadow-lg px-4 py-2">
              <span className="font-bold text-primary">5.8k</span> Success
              Courses
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage institutional approvals efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 bg-gradient-to-br from-card to-card/50">
              <CardHeader>
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">AI-Powered Analysis</CardTitle>
                <CardDescription className="text-base mt-2">
                  Advanced machine learning algorithms analyze and score
                  applications instantly
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 bg-gradient-to-br from-card to-card/50">
              <CardHeader>
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Real-time Analytics</CardTitle>
                <CardDescription className="text-base mt-2">
                  Comprehensive dashboards with actionable insights and
                  performance metrics
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 bg-gradient-to-br from-card to-card/50">
              <CardHeader>
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Enterprise Security</CardTitle>
                <CardDescription className="text-base mt-2">
                  Bank-grade encryption and compliance with industry standards
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="py-20 bg-gradient-to-b from-background to-muted/20"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, efficient workflow from submission to approval
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    1
                  </div>
                </div>
                <Card className="flex-1 border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl">
                      Submit Application
                    </CardTitle>
                    <CardDescription className="text-base mt-2">
                      Institutions upload their documents and details through
                      our intuitive platform. Our AI instantly begins analyzing
                      the submission.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Quick upload
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Instant validation
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Progress tracking
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    2
                  </div>
                </div>
                <Card className="flex-1 border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl">AI Analysis</CardTitle>
                    <CardDescription className="text-base mt-2">
                      Advanced algorithms process documents, verify credentials,
                      and generate comprehensive reports with accuracy scores.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Document verification
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Risk assessment
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Compliance checking
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    3
                  </div>
                </div>
                <Card className="flex-1 border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl">Review & Approve</CardTitle>
                    <CardDescription className="text-base mt-2">
                      Officers review AI-generated insights and make informed
                      decisions quickly with all necessary information at their
                      fingertips.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Review dashboard
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        One-click approval
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                        <CheckCircle className="h-4 w-4" />
                        Instant notifications
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary opacity-10" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Transform Your Workflow?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join leading institutions using AI-powered approvals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button
                size="lg"
                className="text-lg px-8 py-6 rounded-xl shadow-xl hover:shadow-2xl transition-all text-white"
                onClick={() => navigate("/register")}
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 rounded-xl"
                onClick={() => navigate("/login")}
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-card/50">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p className="text-sm">
            &copy; 2025 ApprovalAI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
