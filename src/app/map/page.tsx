import Image from "next/image";
import { MapPin, Search } from "lucide-react";

import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const locations = [
  { name: "University Library", pos: { top: "30%", left: "40%" } },
  { name: "Engineering Building", pos: { top: "55%", left: "25%" } },
  { name: "Student Union", pos: { top: "45%", left: "65%" } },
  { name: "Campus Quad", pos: { top: "60%", left: "50%" } },
];

export default function MapPage() {
  const mapImage = getPlaceholderImage("campus-map");

  if (!mapImage) {
    return <div>Map image not found.</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 md:p-6 border-b">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Interactive Campus Map
        </h1>
        <p className="text-muted-foreground mt-2">Find your way around campus.</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 md:p-6">
        <div className="lg:col-span-2 relative w-full h-[50vh] lg:h-full rounded-lg overflow-hidden shadow-lg">
          <Image
            src={mapImage.imageUrl}
            alt="Campus Map"
            fill
            className="object-cover"
            data-ai-hint={mapImage.imageHint}
            priority
          />
          {locations.map((loc) => (
            <div
              key={loc.name}
              className="absolute group"
              style={{ top: loc.pos.top, left: loc.pos.left }}
            >
              <MapPin className="h-8 w-8 text-primary drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-125 cursor-pointer" />
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max bg-card text-card-foreground text-sm px-2 py-1 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {loc.name}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Navigation</CardTitle>
              <CardDescription>Find a location or get directions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search for buildings, rooms..." className="pl-10" />
              </div>
              <Button className="w-full">Get Directions</Button>
              <Button variant="outline" className="w-full">
                Share My Location
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
