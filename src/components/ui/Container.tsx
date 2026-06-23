import type { HTMLAttributes } from "react";

import { cn } from "@/src/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[90rem] px-6 lg:px-10", className)} {...props} />
  );
}
