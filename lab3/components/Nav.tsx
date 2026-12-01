"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

type CurrentUser = {
  id: number | string;
  fullName?: string;
  full_name?: string;
  email: string;
  role?: string;
};

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        setUser(data?.user ?? data ?? null);
      })
      .catch(() => {
        if (active) setUser(null);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="nav">
      <Link href="/" className="logo">
        BookMart
      </Link>
      <nav style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Link href="/">Нүүр</Link>
        <Link href="/books">Номнууд</Link>
        <Link href="/about">Бидний тухай</Link>

        {user && user.email ? (
          <>
            <span style={{ fontSize: "0.9rem" }}>
              {user.fullName || user.full_name || user.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                padding: "0.35rem 0.75rem",
                borderRadius: "6px",
                border: "1px solid currentColor",
                background: "transparent",
                color: "inherit",
                cursor: "pointer",
              }}
            >
              Гарах
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Нэвтрэх</Link>
            <Link href="/register">Бүртгүүлэх</Link>
          </>
        )}
      </nav>
    </header>
  );
}