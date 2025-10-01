import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Eye, CheckCircle, XCircle, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockInstitutions = [
  {
    id: 1,
    name: "Indian Institute of Technology, Mumbai",
    applicationDate: "2025-01-15",
    status: "pending",
    score: 85,
    naacGrade: "A+",
  },
  {
    id: 2,
    name: "National Institute of Technology, Delhi",
    applicationDate: "2025-01-10",
    status: "under_review",
    score: 78,
    naacGrade: "A",
  },
  {
    id: 3,
    name: "Institute of Engineering and Technology, Bangalore",
    applicationDate: "2025-01-05",
    status: "approved",
    score: 92,
    naacGrade: "A++",
  },
  {
    id: 4,
    name: "College of Technology, Chennai",
    applicationDate: "2024-12-28",
    status: "rejected",
    score: 45,
    naacGrade: "B",
  },
];

const OfficerDashboard = () => {
  const navigate = useNavigate();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary" className="bg-warning text-warning-foreground">Pending</Badge>;
      case "under_review":
        return <Badge variant="secondary" className="bg-primary text-primary-foreground">Under Review</Badge>;
      case "approved":
        return <Badge variant="secondary" className="bg-success text-success-foreground">Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "under_review":
        return <Eye className="h-4 w-4" />;
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Officer Portal</h1>
              <p className="text-xs text-muted-foreground">Application Review</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => navigate("/")} className="rounded-lg">
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50">
            <CardHeader className="pb-3">
              <CardDescription className="text-sm">Total Applications</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{mockInstitutions.length}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-gradient-to-br from-warning/10 to-warning/5">
            <CardHeader className="pb-3">
              <CardDescription className="text-sm">Pending Review</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-warning">
                {mockInstitutions.filter((i) => i.status === "pending").length}
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-gradient-to-br from-success/10 to-success/5">
            <CardHeader className="pb-3">
              <CardDescription className="text-sm">Approved</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-success">
                {mockInstitutions.filter((i) => i.status === "approved").length}
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-gradient-to-br from-destructive/10 to-destructive/5">
            <CardHeader className="pb-3">
              <CardDescription className="text-sm">Rejected</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-destructive">
                {mockInstitutions.filter((i) => i.status === "rejected").length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
  {mockInstitutions.map((institution) => (
    <Card
      key={institution.id}
      className="border-0 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer"
      onClick={() => navigate(`/officer-dashboard/${institution.id}`)}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          {/* Left Section */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {getStatusIcon(institution.status)}
              <h3 className="text-xl font-bold">{institution.name}</h3>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
              <span className="bg-muted px-3 py-1 rounded-lg">
                Application Date: {institution.applicationDate}
              </span>
              <span className="bg-muted px-3 py-1 rounded-lg">
                NAAC Grade: {institution.naacGrade}
              </span>
              {getStatusBadge(institution.status)}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end mt-4">
          <Button
            onClick={() => navigate(`/officer-dashboard/${institution.id}`)}
            className="rounded-lg"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  ))}
</div>

      </div>
    </div>
  );
};

export default OfficerDashboard;