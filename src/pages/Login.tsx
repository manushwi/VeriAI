import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (role: "institution" | "officer") => {
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Login Successful",
      description: `Welcome ${role === "institution" ? "Institution" : "Officer"}!`,
    });

    if (role === "institution") {
      navigate("/institution-dashboard");
    } else {
      navigate("/officer-dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2">
            <Shield className="h-10 w-10 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">UGC/AICTE Portal</h1>
              <p className="text-sm text-muted-foreground">Login to continue</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="institution" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="institution">Institution</TabsTrigger>
            <TabsTrigger value="officer">Officer</TabsTrigger>
          </TabsList>

          <TabsContent value="institution">
            <Card>
              <CardHeader>
                <CardTitle>Institution Login</CardTitle>
                <CardDescription>
                  Login to submit and manage your approval application
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="inst-email">Email</Label>
                  <Input
                    id="inst-email"
                    type="email"
                    placeholder="institution@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inst-password">Password</Label>
                  <Input
                    id="inst-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full text-white"
                  onClick={() => handleLogin("institution")}
                >
                  Login as Institution
                </Button>
                <p className="text-sm text-center text-muted-foreground">
                  Don't have an account?{" "}
                  <a href="/register" className="text-primary hover:underline">
                    Register here
                  </a>
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="officer">
            <Card>
              <CardHeader>
                <CardTitle>Officer Login</CardTitle>
                <CardDescription>
                  Login to review and process approval applications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="officer-email">Email</Label>
                  <Input
                    id="officer-email"
                    type="email"
                    placeholder="officer@ugc.gov.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="officer-password">Password</Label>
                  <Input
                    id="officer-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full text-white"
                  onClick={() => handleLogin("officer")}
                >
                  Login as Officer
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-4 text-center">
          <Button variant="link" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;