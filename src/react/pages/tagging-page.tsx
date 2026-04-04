import { LabelPanel, TagPanel } from "@/components/tagging";

export default function TaggingPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Tagging Page</h1>
      </div>

      <div className="flex">
        <TagPanel />
        <LabelPanel />
      </div>
    </div>
  );
}
