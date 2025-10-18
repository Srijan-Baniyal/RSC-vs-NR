import { NextResponse } from "next/server";
import { comments } from "@/app/lib/data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Simulate network delay (this creates the waterfall in traditional approach)
  await new Promise((resolve) => setTimeout(resolve, 300));

  const recipeComments = comments[id as keyof typeof comments] || [];

  return NextResponse.json(recipeComments);
}

export async function POST(request: Request) {
  const body = await request.json();

  // In a real app, you'd save to a database here
  // For now, just return success
  return NextResponse.json({ success: true, comment: body });
}
