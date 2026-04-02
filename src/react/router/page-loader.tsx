import { Skeleton } from "@/components/ui/skeleton";

export default function PageLoader() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 p-4">
      <Skeleton className="h-12 w-48 rounded-lg" />
      <div className="flex gap-2">
        <Skeleton className="h-10 w-20 rounded-md" />
        <Skeleton className="h-10 w-20 rounded-md" />
      </div>
      <Skeleton className="h-8 w-40 rounded-md" />
      <Skeleton className="h-64 w-full max-w-md rounded-lg" />
    </div>
  );
}
