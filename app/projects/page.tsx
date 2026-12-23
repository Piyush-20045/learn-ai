import { redirect } from "next/navigation";
export default function Page() {
  redirect("/roadmap?projects=1");
}
