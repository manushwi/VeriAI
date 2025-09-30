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
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Institution Dashboard</h1>
              <p className="text-xs text-muted-foreground">Manage your approval application</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Application Progress</CardTitle>
            <CardDescription>Complete all sections to submit your application</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Completion</span>
                <span className="font-semibold">{completionPercentage.toFixed(0)}%</span>
              </div>
              <Progress value={completionPercentage} />
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Document Upload Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                <CardTitle>Document Upload</CardTitle>
              </div>
              <CardDescription>Upload required documents for approval</CardDescription>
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
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building className="h-5 w-5 text-primary" />
                <CardTitle>Institution Details</CardTitle>
              </div>
              <CardDescription>Provide your institution information</CardDescription>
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
                className="w-full" 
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
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Application Status</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Current Status: Under Review</p>
                <p className="text-sm text-muted-foreground">
                  Your application is being processed by the approval committee
                </p>
              </div>
              <Button disabled={completionPercentage < 100}>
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