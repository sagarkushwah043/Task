"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ClientWrapper({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  if (loading) {
    return <div className="text-center p-10">Loading...</div>;
  }

  return <>{children}</>;
}
