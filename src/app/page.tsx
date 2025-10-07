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
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { cn } from "@/lib/utils";


const categoryIcons: { [key: string]: React.ElementType } = {
  Workshop: BookOpen,
  Social: Users,
  Sports: Dumbbell,
  Academic: BookOpen,
  Concert: Music,
};

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                {title}
              </h3>
              <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default function EventsPage() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [rsvpedEvents, setRsvpedEvents] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Set initial date only on the client to avoid hydration mismatch
    setSelectedDate(new Date());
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
                  cell: "w-full p-0 text-center text-sm relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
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
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
        <h2 className="font-headline text-3xl font-semibold mb-8 text-center">
          Explore Event Categories
        </h2>
        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
            <GridItem
                area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
                icon={<BookOpen className="h-4 w-4" />}
                title="Workshops"
                description="Expand your skills with hands-on learning experiences."
            />
            <GridItem
                area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
                icon={<Users className="h-4 w-4" />}
                title="Social Events"
                description="Meet new people and have fun at campus gatherings."
            />
            <GridItem
                area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
                icon={<Dumbbell className="h-4 w-4" />}
                title="Sports & Fitness"
                description="Cheer on our teams or join in on fitness activities."
            />
            <GridItem
                area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
                icon={<BookOpen className="h-4 w-4" />}
                title="Academic Lectures"
                description="Deepen your knowledge with talks from experts."
            />
            <GridItem
                area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
                icon={<Music className="h-4 w-4" />}
                title="Concerts & Arts"
                description="Experience the vibrant arts and culture scene on campus."
            />
        </ul>
      </section>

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
