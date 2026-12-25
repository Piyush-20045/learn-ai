import { notFound } from "next/navigation";
import { lessons } from "@/data/course";
import { Reader } from "@/components/learning/reader";
import One from "@/content/lessons/1.mdx";
import Two from "@/content/lessons/2.mdx";
import Three from "@/content/lessons/3.mdx";
import Four from "@/content/lessons/4.mdx";
import Five from "@/content/lessons/5.mdx";
import Six from "@/content/lessons/6.mdx";
import Seven from "@/content/lessons/7.mdx";
import Day8 from "@/content/lessons/8.mdx";
import Day9 from "@/content/lessons/9.mdx";
import Day10 from "@/content/lessons/10.mdx";
import Day11 from "@/content/lessons/11.mdx";
import Day12 from "@/content/lessons/12.mdx";
import Day13 from "@/content/lessons/13.mdx";
import Day14 from "@/content/lessons/14.mdx";
import Day15 from "@/content/lessons/15.mdx";
import Day16 from "@/content/lessons/16.mdx";
import Day17 from "@/content/lessons/17.mdx";
import Day18 from "@/content/lessons/18.mdx";
import Day19 from "@/content/lessons/19.mdx";
import Day20 from "@/content/lessons/20.mdx";
import Day21 from "@/content/lessons/21.mdx";
const bodies = [
  One,
  Two,
  Three,
  Four,
  Five,
  Six,
  Seven,
  Day8,
  Day9,
  Day10,
  Day11,
  Day12,
  Day13,
  Day14,
  Day15,
  Day16,
  Day17,
  Day18,
  Day19,
  Day20,
  Day21,
];
export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = lessons.find((l) => l.slug === slug);
  if (!lesson) notFound();
  return {
    title: "Day " + lesson.day + " · " + lesson.title,
    description: lesson.task,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = lessons.find((l) => l.slug === slug);
  if (!lesson) notFound();
  const Body = bodies[lesson.day - 1];
  return (
    <Reader key={slug} lesson={lesson}>
      {Body && <Body />}
    </Reader>
  );
}
