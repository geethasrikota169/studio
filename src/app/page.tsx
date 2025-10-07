"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import {
  BookOpen,
  Calendar as CalendarIcon,
  MapPin,
  Music,
  Users,
  Dumbbell,
  Check,
} from "lucide-react";
import { format, isSameDay } from "date-fns";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { allEvents, Event } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const categoryIcons: { [key: string]: React.ElementType } = {
  Workshop: BookOpen,
  Social: Users,
  Sports: Dumbbell,
  Academic: BookOpen,
  Concert: Music,
};

export default function EventsPage() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [rsvpedEvents, setRsvpedEvents] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Set initial date only on the client to avoid hydration mismatch
    if (typeof window !== 'undefined') {
      setSelectedDate(new Date());
    }
  }, []);

  const filteredEvents = useMemo(() => {
    if (!selectedDate) return [];
    return allEvents.filter((event) => {
      const dateMatch = isSameDay(event.date, selectedDate);
      const categoryMatch =
        selectedCategory === "All" || event.category === selectedCategory;
      return dateMatch && categoryMatch;
    });
  }, [selectedDate, selectedCategory]);
  
  const handleRsvp = (eventId: string) => {
    const newRsvpedEvents = new Set(rsvpedEvents);
    if (newRsvpedEvents.has(eventId)) {
      newRsvpedEvents.delete(eventId);
    } else {
      newRsvpedEvents.add(eventId);
      toast({
        title: "RSVP Confirmed!",
        description: "You'll receive a reminder for this event.",
      });
    }
    setRsvpedEvents(newRsvpedEvents);
    setSelectedEvent(null);
  };

  const EventIcon = categoryIcons[selectedEvent?.category ?? ''] || CalendarIcon;

  const allEventsForTestimonials = allEvents.map(event => {
    const eventImage = getPlaceholderImage(event.image);
    return {
      quote: event.description,
      name: event.title,
      designation: `${event.category} - ${format(event.date, "p")} @ ${event.location}`,
      src: eventImage?.imageUrl ?? '',
      imageHint: eventImage?.imageHint ?? ''
    }
  }).filter(e => e.src);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <header className="mb-6 md:mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Campus Events
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Discover what's happening around you.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <aside className="lg:col-span-1 md:col-span-1 col-span-1 space-y-6">
          <Card>
            <CardContent className="p-1 flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md"
                classNames={{
                  cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20 w-full",
                }}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Filter by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Categories</SelectItem>
                  <SelectItem value="Academic">Academic</SelectItem>
                  <SelectItem value="Social">Social</SelectItem>
                  <SelectItem value="Sports">Sports</SelectItem>
                  <SelectItem value="Workshop">Workshop</SelectItem>
                  <SelectItem value="Concert">Concert</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </aside>

        <main className="md:col-span-3">
          <h2 className="font-headline text-3xl font-semibold mb-4">
            Events for {selectedDate ? format(selectedDate, "PPP") : "All Dates"}
          </h2>
          {selectedDate && filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {filteredEvents.map((event) => {
                const CategoryIcon = categoryIcons[event.category];
                const eventImage = getPlaceholderImage(event.image);
                return (
                  <Card
                    key={event.id}
                    className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
                    onClick={() => setSelectedEvent(event)}
                  >
                    {eventImage && (
                        <div className="relative h-40 w-full">
                        <Image
                            src={eventImage.imageUrl}
                            alt={event.title}
                            fill
                            className="object-cover"
                            data-ai-hint={eventImage.imageHint}
                        />
                        </div>
                    )}
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CategoryIcon className="h-5 w-5 text-primary" />
                        <span>{event.title}</span>
                      </CardTitle>
                      <CardDescription>{format(event.date, "p")} @ {event.location}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {event.description}
                      </p>
                    </CardContent>
                     <CardFooter>
                       <Button variant="link" className="p-0">View Details &rarr;</Button>
                     </CardFooter>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-16 rounded-lg border-2 border-dashed bg-card">
              <CalendarIcon className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="font-headline text-xl font-semibold">
                {selectedDate ? 'No Events Found' : 'Loading events...'}
              </h3>
              <p className="text-muted-foreground mt-2">
                {selectedDate ? 'Try selecting a different date or category.' : 'Please wait.'}
              </p>
            </div>
          )}
        </main>
      </div>

      <section className="mt-16">
        <h2 className="font-headline text-3xl font-semibold mb-4 text-center">
          All Events
        </h2>
        <div className="relative flex flex-col items-center justify-center">
          <AnimatedTestimonials items={allEventsForTestimonials} />
        </div>
      </section>

      {selectedEvent && (
        <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 font-headline text-2xl">
                 <EventIcon className="h-6 w-6 text-primary" />
                 {selectedEvent.title}
              </DialogTitle>
              <DialogDescription className="pt-2">
                {format(selectedEvent.date, "PPPP, p")}
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4" />
                  {selectedEvent.location}
                </div>
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 text-sm">{selectedEvent.description}</div>
            <DialogFooter>
              <Button 
                onClick={() => handleRsvp(selectedEvent.id)}
                className="w-full"
                variant={rsvpedEvents.has(selectedEvent.id) ? "secondary" : "default"}
              >
                {rsvpedEvents.has(selectedEvent.id) ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    RSVP'd
                  </>
                ) : "RSVP Now"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
