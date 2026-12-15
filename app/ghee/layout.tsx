import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./ghee.css";

export const metadata: Metadata = {
  title: "Coco Drink",
  description: "Follow a coconut from the palm to its landing in the Coco Drink scroll animation.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body className="ghee-site" id="top">{children}</body></html>;
}
