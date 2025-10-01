import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Shield, Upload, FileText, Building } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const InstitutionDashboard = () => {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState({
    accreditation: false,
    faculty: false,
    infrastructure: false,
    financial: false,
  });

  const completionPercentage = (Object.values(uploadedDocs).filter(Boolean).length / 4) * 100;

  const handleFileUpload = (docType: keyof typeof uploadedDocs) => {
    setUploadedDocs({
      ...uploadedDocs,
      [docType]: true,
    });
    toast({
      title: "Document Uploaded",
      description: "Your document has been uploaded successfully",
    });
  };

  const handleSaveDetails = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Details Saved",
        description: "Your institution details have been saved successfully",
      });
    }, 1500);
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
              <h1 className="text-xl font-bold">Institution Portal</h1>
              <p className="text-xs text-muted-foreground">Application Management</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => navigate("/")} className="rounded-lg">
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Section */}
        <Card className="mb-8 border-0 shadow-lg bg-gradient-to-br from-card to-card/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Application Progress</CardTitle>
                <CardDescription className="text-base mt-1">Complete all sections to submit your application</CardDescription>
              </div>
              <div className="text-4xl font-bold text-primary">{completionPercentage.toFixed(0)}%</div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={completionPercentage} className="h-3" />
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Document Upload Section */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">Document Upload</CardTitle>
                  <CardDescription className="text-sm mt-1">Upload required documents for approval</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Accreditation Certificate (NAAC/NBA)</Label>
                <div className="flex gap-2">
                  <Input type="file" onChange={() => handleFileUpload("accreditation")} />
                  {uploadedDocs.accreditation && (
                    <Button size="sm" variant="outline" className="text-success">
                      ✓
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Faculty Details Document</Label>
                <div className="flex gap-2">
                  <Input type="file" onChange={() => handleFileUpload("faculty")} />
                  {uploadedDocs.faculty && (
                    <Button size="sm" variant="outline" className="text-success">
                      ✓
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Infrastructure Report</Label>
                <div className="flex gap-2">
                  <Input type="file" onChange={() => handleFileUpload("infrastructure")} />
                  {uploadedDocs.infrastructure && (
                    <Button size="sm" variant="outline" className="text-success">
                      ✓
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Financial Statements</Label>
                <div className="flex gap-2">
                  <Input type="file" onChange={() => handleFileUpload("financial")} />
                  {uploadedDocs.financial && (
                    <Button size="sm" variant="outline" className="text-success">
                      ✓
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Institution Details Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">Institution Details</CardTitle>
                  <CardDescription className="text-sm mt-1">Provide your institution information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="naacGrade">NAAC Grade</Label>
                <Input id="naacGrade" placeholder="e.g., A+" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nirfRank">NIRF Rank</Label>
                <Input id="nirfRank" type="number" placeholder="e.g., 56" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="facultyCount">Total Faculty Count</Label>
                <Input id="facultyCount" type="number" placeholder="e.g., 150" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentCount">Total Students</Label>
                <Input id="studentCount" type="number" placeholder="e.g., 2000" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="placementRate">Placement Rate (%)</Label>
                <Input id="placementRate" type="number" placeholder="e.g., 85" />
              </div>

              <Button 
                className="w-full text-white" 
                onClick={handleSaveDetails}
                disabled={isSaving}
              >
                {isSaving ? (
                  <span className="flex items-center gap-2 animate-pulse">
                    <span className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </span>
                ) : (
                  "Save Details"
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Status Card */}
        <Card className="mt-6 border-0 shadow-lg bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Application Status</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg">Current Status: Under Review</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your application is being processed by the approval committee
                </p>
              </div>
              <Button 
                disabled={completionPercentage < 100}
                className="rounded-lg text-white"
                size="lg"
              >
                Submit Application
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InstitutionDashboard;