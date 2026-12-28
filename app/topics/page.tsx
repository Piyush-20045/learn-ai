import { TopicList } from "./topic-list";

export const metadata = { title: "Topics" };

export default function Topics() {
  return (
    <div className="stack">
      <div>
        <h1>AI engineering topics</h1>
        <p className="sub mt-2">
          Follow the days in order. Each topic opens its lesson. Use the extra
          study ideas when you need more background.
        </p>
      </div>
      <TopicList />
    </div>
  );
}
