import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Shield,
  ArrowLeft,
  FileCheck,
  AlertTriangle,
  TrendingUp,
  Download,
  CheckCircle,
  XCircle,
  FileText,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianAxis, Tooltip, Legend } from "recharts";

const InstitutionDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [comments, setComments] = useState("");

  // Hardcoded AI Analysis Data
  const aiAnalysis = {
    documentSufficiency: 85,
    performanceScore: 72,
    naacGrade: "A",
    nirfRank: 56,
    riskFlags: [
      "Missing updated faculty qualification documents",
      "Placement report data is from 2023 (needs 2024 update)",
    ],
  };

  const documentData = [
    { name: "Complete", value: 85, color: "hsl(var(--primary))" },
    { name: "Missing", value: 15, color: "hsl(var(--primary-foreground))" },
  ];

  const performanceData = [
    { category: "Academic", score: 85 },
    { category: "Infrastructure", score: 78 },
    { category: "Faculty", score: 65 },
    { category: "Placements", score: 82 },
    { category: "Research", score: 70 },
  ];

  const uploadedDocuments = [
    { name: "Accreditation Certificate (NAAC/NBA)", uploaded: true, date: "2025-01-10" },
    { name: "Faculty Details Document", uploaded: true, date: "2025-01-12" },
    { name: "Infrastructure Report", uploaded: true, date: "2025-01-13" },
    { name: "Financial Statements", uploaded: true, date: "2025-01-14" },
  ];

  const handleApprove = () => {
    toast({
      title: "Application Approved",
      description: "The institution has been notified of the approval",
    });
    navigate("/officer-dashboard");
  };

  const handleReject = () => {
    if (!comments.trim()) {
      toast({
        title: "Comments Required",
        description: "Please provide comments for rejection",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Application Rejected",
      description: "The institution has been notified with your comments",
    });
    navigate("/officer-dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/officer-dashboard")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">Institution Analysis</h1>
                <p className="text-xs text-muted-foreground">AI-Powered Review Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Institution Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Indian Institute of Technology, Mumbai</CardTitle>
            <CardDescription>Application submitted on January 15, 2025</CardDescription>
          </CardHeader>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* AI Score Cards */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-success" />
                <CardTitle className="text-lg">Document Sufficiency</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-success">
                  {aiAnalysis.documentSufficiency}%
                </div>
                <Progress value={aiAnalysis.documentSufficiency} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  Most documents are complete and verified
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Performance Score</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">
                  {aiAnalysis.performanceScore}/100
                </div>
                <Progress value={aiAnalysis.performanceScore} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  Above average institutional performance
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <CardTitle className="text-lg">Risk Assessment</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-warning">
                  {aiAnalysis.riskFlags.length}
                </div>
                <p className="text-sm text-muted-foreground">Issues flagged for review</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Document Sufficiency Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Document Completeness</CardTitle>
              <CardDescription>Overall document verification status</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={documentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#212121"
                    dataKey="value"
                  >
                    {documentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Breakdown</CardTitle>
              <CardDescription>Category-wise performance scores</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={performanceData}>
                  <CartesianAxis strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Risk Flags */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Flags</CardTitle>
              <CardDescription>Issues requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiAnalysis.riskFlags.map((flag, index) => (
                  <div key={index} className="flex gap-3 p-3 border rounded-lg bg-warning/10">
                    <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                    <p className="text-sm">{flag}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Key Metrics</CardTitle>
              <CardDescription>Institution performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">NAAC Grade</span>
                  <Badge variant="secondary" className="bg-success text-success-foreground">
                    {aiAnalysis.naacGrade}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">NIRF Rank</span>
                  <span className="font-semibold">{aiAnalysis.nirfRank}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Faculty Count</span>
                  <span className="font-semibold">150</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Student Count</span>
                  <span className="font-semibold">2000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Placement Rate</span>
                  <span className="font-semibold">85%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Uploaded Documents */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Uploaded Documents</CardTitle>
            </div>
            <CardDescription>Documents submitted by the institution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedDocuments.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <FileCheck className="h-5 w-5 text-success" />
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">Uploaded on {doc.date}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Review & Decision</CardTitle>
            <CardDescription>Approve or reject this application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Comments (Required for rejection)</label>
              <Textarea
                placeholder="Enter your comments here..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
              <Button variant="destructive" className="flex-1" onClick={handleReject}>
                <XCircle className="h-4 w-4 mr-2" />
                Reject Application
              </Button>
              <Button className="flex-1 text-white" onClick={handleApprove}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve Application
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InstitutionDetail;