import { MapPin, DollarSign, Star, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const FilterBar = () => {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center">
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-primary" />
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ny">New York</SelectItem>
            <SelectItem value="la">Los Angeles</SelectItem>
            <SelectItem value="ch">Chicago</SelectItem>
            <SelectItem value="sf">San Francisco</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <DollarSign className="h-4 w-4 text-primary" />
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">$0 - $100</SelectItem>
            <SelectItem value="mid">$100 - $300</SelectItem>
            <SelectItem value="high">$300+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Stethoscope className="h-4 w-4 text-primary" />
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Specialization" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cardio">Cardiology</SelectItem>
            <SelectItem value="derm">Dermatology</SelectItem>
            <SelectItem value="ortho">Orthopedics</SelectItem>
            <SelectItem value="pedi">Pediatrics</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Star className="h-4 w-4 text-primary" />
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="4">4+ Stars</SelectItem>
            <SelectItem value="3">3+ Stars</SelectItem>
            <SelectItem value="all">All Ratings</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline">Clear Filters</Button>
    </div>
  );
};
