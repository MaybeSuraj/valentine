import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Valentine from "@/models/Valentine";
import ValentineDynamic from "./ValentineDynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  await connectDB();
  const valentine = await Valentine.findOne({ shortId: id }).lean();

  if (!valentine) {
    return { title: "Not Found" };
  }

  return {
    title: `${valentine.senderName} has a Valentine for ${valentine.recipientName}`,
    description: "Someone special has a Valentine's message for you!",
  };
}

export default async function ValentinePage({ params }: PageProps) {
  const { id } = await params;
  await connectDB();

  const valentine = await Valentine.findOne({ shortId: id }).lean();

  if (!valentine) {
    notFound();
  }

  const data = {
    senderName: valentine.senderName,
    recipientName: valentine.recipientName,
    message: valentine.message,
    images: valentine.images,
  };

  return <ValentineDynamic data={data} />;
}
