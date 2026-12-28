import { TopicList } from "./topic-list";

export const metadata = { title: "Topics" };

export default function Topics() {
  return (
    <div className="stack">
      <div>
        <h1>AI engineering topics</h1>
        <p className="sub mt-2">
          Follow the days in order. Open Skills to review for prerequisites,
          worked examples and optional extensions. Each group links to its project.
        </p>
      </div>
      <TopicList />
    </div>
  );
}
