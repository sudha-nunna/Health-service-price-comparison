import { FlaskConical } from "lucide-react";
import { LabTestCard } from "@/components/LabTestCard";
import { SearchBar } from "@/components/SearchBar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LabTests = () => {
  

  const popularTests = [
    {
      name: "Complete Blood Count (CBC)",
      description: "Comprehensive blood test to check overall health and detect disorders",
      price: 45,
      duration: "24 hours",
      homeCollection: true,
      popular: true,
    },
    {
      name: "Lipid Panel",
      description: "Measures cholesterol levels to assess heart disease risk",
      price: 55,
      duration: "24 hours",
      homeCollection: true,
      popular: true,
    },
    {
      name: "Thyroid Function Test",
      description: "Evaluates thyroid gland function and hormone levels",
      price: 65,
      duration: "48 hours",
      homeCollection: true,
      popular: true,
    },
  ];

  const diagnosticTests = [
    {
      name: "Diabetes Screening",
      description: "HbA1c and fasting glucose tests for diabetes detection",
      price: 70,
      duration: "24 hours",
      homeCollection: true,
    },
    {
      name: "Liver Function Test",
      description: "Assesses liver health and detects liver diseases",
      price: 60,
      duration: "24 hours",
      homeCollection: true,
    },
    {
      name: "Kidney Function Test",
      description: "Evaluates kidney health and function",
      price: 50,
      duration: "24 hours",
      homeCollection: true,
    },
  ];

  const packageTests = [
    {
      name: "Basic Health Checkup",
      description: "Comprehensive package including CBC, lipid panel, and more",
      price: 199,
      duration: "48 hours",
      homeCollection: true,
    },
    {
      name: "Advanced Health Checkup",
      description: "Complete health assessment with 50+ parameters",
      price: 399,
      duration: "72 hours",
      homeCollection: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent/10 via-background to-primary/10 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FlaskConical className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Lab Tests & Diagnostics</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Book lab tests online with home sample collection and get reports digitally
            </p>
            <SearchBar placeholder="Search for lab tests..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-8">
            <div className="bg-card p-6 rounded-lg text-center">
              <h3 className="font-semibold text-2xl text-foreground mb-2">500+</h3>
              <p className="text-muted-foreground">Tests Available</p>
            </div>
            <div className="bg-card p-6 rounded-lg text-center">
              <h3 className="font-semibold text-2xl text-foreground mb-2">24-48hrs</h3>
              <p className="text-muted-foreground">Fast Results</p>
            </div>
            <div className="bg-card p-6 rounded-lg text-center">
              <h3 className="font-semibold text-2xl text-foreground mb-2">100%</h3>
              <p className="text-muted-foreground">Safe & Hygienic</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tests Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="popular" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="popular">Popular</TabsTrigger>
              <TabsTrigger value="diagnostic">Diagnostic</TabsTrigger>
              <TabsTrigger value="packages">Packages</TabsTrigger>
            </TabsList>

            <TabsContent value="popular">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularTests.map((test, idx) => (
                  <LabTestCard key={idx} {...test} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="diagnostic">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {diagnosticTests.map((test, idx) => (
                  <LabTestCard key={idx} {...test} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="packages">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {packageTests.map((test, idx) => (
                  <LabTestCard key={idx} {...test} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground text-2xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Select Test</h3>
              <p className="text-sm text-muted-foreground">Choose from 500+ lab tests</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground text-2xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Schedule Collection</h3>
              <p className="text-sm text-muted-foreground">Book a convenient time slot</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground text-2xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Sample Collection</h3>
              <p className="text-sm text-muted-foreground">Trained phlebotomist visits your home</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground text-2xl font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">Get Reports</h3>
              <p className="text-sm text-muted-foreground">Receive digital reports online</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LabTests;
