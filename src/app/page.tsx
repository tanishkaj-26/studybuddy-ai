import { AuthRedirect } from "@/components/auth-redirect";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

function Loading() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <AuthRedirect />
    </Suspense>
  );
}
