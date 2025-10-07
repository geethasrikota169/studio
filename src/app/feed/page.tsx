"use client"

import Image from "next/image";
import { socialFeed, Post } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/placeholder-images";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function CreatePost() {
  return (
    <Card>
      <CardHeader>
        <h2 className="font-headline text-2xl font-semibold">Create a Post</h2>
      </CardHeader>
      <CardContent>
        <Textarea placeholder="What's happening on campus?" />
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button>Post</Button>
      </CardFooter>
    </Card>
  );
}

function PostCard({ post }: { post: Post }) {
  const authorAvatar = getPlaceholderImage(post.author.avatar);
  const postImage = post.image ? getPlaceholderImage(post.image) : null;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={post.author.name} data-ai-hint={authorAvatar.imageHint} />}
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap">{post.content}</p>
        {postImage && (
          <div className="mt-4 relative h-64 w-full rounded-lg overflow-hidden">
            <Image
              src={postImage.imageUrl}
              alt="Post content"
              fill
              className="object-cover"
              data-ai-hint={postImage.imageHint}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function FeedPage() {
  return (
    <div className="container mx-auto p-4 md:p-6">
      <header className="mb-6 md:mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Social Feed
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          See what your fellow students are up to.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <main className="md:col-span-2 space-y-6">
          {socialFeed.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </main>
        <aside className="md:col-span-1">
            <div className="sticky top-6">
                 <CreatePost />
            </div>
        </aside>
      </div>
    </div>
  );
}
