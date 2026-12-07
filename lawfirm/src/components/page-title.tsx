"use client";

import { useEffect } from "react";

/** Sets the document title for the active language. */
export function PageTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}
