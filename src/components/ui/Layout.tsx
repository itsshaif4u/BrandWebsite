import * as React from "react";
import { cn } from "@/src/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  className?: string;
  children?: React.ReactNode;
}

export const Container = ({
  className,
  as: Component = "div",
  children,
  ...props
}: ContainerProps) => {
  return (
    <Component
      className={cn("mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12", className)}
      {...props}
    >
      {children}
    </Component>
  );
};

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export const Section = ({
  className,
  padding = "md",
  children,
  ...props
}: SectionProps) => {
  const paddingMap = {
    none: "py-0",
    sm: "py-12 md:py-16",
    md: "py-20 md:py-24",
    lg: "py-32 md:py-40",
    xl: "py-48 md:py-64",
  };

  return (
    <section
      className={cn(paddingMap[padding], className)}
      {...props}
    >
      {children}
    </section>
  );
};
