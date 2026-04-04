import { Tag } from "lucide-react";
import Panel from "./_panel";

export default function TagPanel() {
  const tags = [{ id: "1", label: "Tag 1" }];

  return <Panel items={tags} icon={<Tag />} />;
}
