import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const userAvatar = getPlaceholderImage("profile-avatar");

  return (
    <div className="container mx-auto p-4 md:p-6">
      <header className="mb-6 md:mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          My Profile
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Manage your campus presence and event history.
        </p>
      </header>
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <Avatar className="h-24 w-24 mx-auto mb-4 ring-4 ring-primary ring-offset-4 ring-offset-background">
            {userAvatar && (
              <AvatarImage src={userAvatar.imageUrl} alt="User Name" data-ai-hint={userAvatar.imageHint} />
            )}
            <AvatarFallback>UN</AvatarFallback>
          </Avatar>
          <CardTitle className="font-headline text-3xl">User Name</CardTitle>
          <CardDescription>Computer Science Major | Class of 2025</CardDescription>
        </CardHeader>
        <CardContent>
          <Separator className="my-4" />
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground">EMAIL</h3>
              <p>user.name@university.edu</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-muted-foreground">INTERESTS</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="secondary">Technology</Badge>
                <Badge variant="secondary">Basketball</Badge>
                <Badge variant="secondary">Live Music</Badge>
                <Badge variant="secondary">Volunteering</Badge>
              </div>
            </div>
             <div>
              <h3 className="font-semibold text-sm text-muted-foreground">EVENTS RSVP'D</h3>
              <p>5</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
