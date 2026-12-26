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
import Day22 from "@/content/lessons/22.mdx";
import Day23 from "@/content/lessons/23.mdx";
import Day24 from "@/content/lessons/24.mdx";
import Day25 from "@/content/lessons/25.mdx";
import Day26 from "@/content/lessons/26.mdx";
import Day27 from "@/content/lessons/27.mdx";
import Day28 from "@/content/lessons/28.mdx";
import Day29 from "@/content/lessons/29.mdx";
import Day30 from "@/content/lessons/30.mdx";
import Day31 from "@/content/lessons/31.mdx";
import Day32 from "@/content/lessons/32.mdx";
import Day33 from "@/content/lessons/33.mdx";
import Day34 from "@/content/lessons/34.mdx";
import Day35 from "@/content/lessons/35.mdx";
import Day36 from "@/content/lessons/36.mdx";
import Day37 from "@/content/lessons/37.mdx";
import Day38 from "@/content/lessons/38.mdx";
import Day39 from "@/content/lessons/39.mdx";
import Day40 from "@/content/lessons/40.mdx";
import Day41 from "@/content/lessons/41.mdx";
import Day42 from "@/content/lessons/42.mdx";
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
  Day22,
  Day23,
  Day24,
  Day25,
  Day26,
  Day27,
  Day28,
  Day29,
  Day30,
  Day31,
  Day32,
  Day33,
  Day34,
  Day35,
  Day36,
  Day37,
  Day38,
  Day39,
  Day40,
  Day41,
  Day42,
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
