import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { DoctorCard } from "@/components/DoctorCard";
import { Button } from "@/components/ui/button";
import { Heart, Users, Award, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-healthcare.jpg";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

const Index = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({ queryKey: ["specialists", "featured"], queryFn: () => api.listSpecialists() });
  const featuredDoctors = (data as any)?.specialists?.map((s: any) => ({
    id: s._id,
    name: s.name,
    specialization: s.specialty,
    rating: 0,
    reviews: 0,
    fee: 100,
    location: s.hospital || "",
    availableToday: false,
  })) || [];

  return (
        <div className="min-h-screen bg-background pt-20">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find & Compare Healthcare Services
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Compare prices, read reviews, and book appointments with top-rated doctors and hospitals
            </p>
            <SearchBar />
          </div>

          <div className="mt-12">
            <img 
              src={heroImage} 
              alt="Healthcare professionals" 
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-card border-y">
        <div className="container mx-auto px-4">
          <FilterBar />
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">10,000+</h3>
              <p className="text-muted-foreground">Verified Doctors</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">500+</h3>
              <p className="text-muted-foreground">Hospitals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">4.8/5</h3>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">50K+</h3>
              <p className="text-muted-foreground">Happy Patients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Top-Rated Healthcare Providers</h2>
            <p className="text-lg text-muted-foreground">
              Connect with highly qualified doctors and specialists
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {isLoading ? (
              <div className="text-muted-foreground">Loading specialists...</div>
            ) : (
              featuredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} {...doctor} />
              ))
            )}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline">
              View All Doctors
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Take Control of Your Healthcare?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Compare prices, book appointments, and save on healthcare services
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate("/comparison")}>
              Compare Providers
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Book Lab Test
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">HealthCompare</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your trusted platform for comparing healthcare services and making informed decisions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Find Doctors</li>
                <li>Book Appointments</li>
                <li>Lab Tests</li>
                <li>Compare Prices</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Contact</li>
                <li>Careers</li>
                <li>Blog</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 HealthCompare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
