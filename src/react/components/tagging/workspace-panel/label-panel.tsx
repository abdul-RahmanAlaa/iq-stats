import { Bookmark } from "lucide-react";
import Panel from "./_panel";

export default function LabelPanel() {
  const labels = [{ id: "1", label: "Label 1" }];

  return <Panel items={labels} icon={<Bookmark />} />;
}
