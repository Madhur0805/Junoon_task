"use client";

import { useEffect, useState } from "react";
// Import shadcn components
// Use ./ui instead of @/components/ui
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import { Button } from "./ui/button";

export default function PhotoOfTheDay() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch from OUR custom API
        const response = await fetch('/api/daily-photo');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching photo:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Loading State (Skeleton)
  if (loading) {
    return (
      <Card className="w-full max-w-md mx-auto mt-8">
        <Skeleton className="h-64 w-full rounded-t-lg" />
        <CardHeader>
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!data) return <div className="text-center mt-10 text-red-500">Failed to load content.</div>;

  // Actual UI
  return (
    <Card className="w-full max-w-md mx-auto mt-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-neutral-200 dark:border-neutral-800">
      <div className="relative h-64 w-full overflow-hidden rounded-t-lg">
        <img 
          src={data.url} 
          alt={data.title} 
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl font-bold">{data.title}</CardTitle>
        <CardDescription>
          Captured by <span className="font-semibold text-primary">{data.photographer}</span> • {data.date}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          {data.description}
        </p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">View Full Gallery</Button>
      </CardFooter>
    </Card>
  );
}