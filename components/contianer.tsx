import { cn } from "@/lib/utils";
import React from "react";

export const Contianer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: String;
}) => {
  return (
    <div
      className={cn(
        "flex w-full items-start justify-start bg-white md:max-w-3xl",
        className,
      )}
    >
      {children}
    </div>
  );
};
