import { NextResponse } from 'next/server';

export async function GET() {
  // This simulates a database response
  const photoData = {
    id: "junoon-daily-01",
    title: "Golden Hour at Campus",
    description: "Capturing the vibrant evening hues near the main block. A study in light and shadow.",
    // High-quality sample image from Unsplash
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    photographer: "Junoon Team",
    date: new Date().toLocaleDateString(),
  };

  return NextResponse.json(photoData);
}