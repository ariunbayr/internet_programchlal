"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || data?.error || "Бүртгүүлэхэд алдаа гарлаа");
        setLoading(false);
        return;
      }

      // Амжилттай бүртгүүлсний дараа нэвтрэх хуудас руу шилжинэ
      router.push("/login");
      router.refresh();
    } catch {
      setError("Сервертэй холбогдоход алдаа гарлаа");
      setLoading(false);
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>Бүртгүүлэх</h1>
        <p style={styles.subtitle}>BookMart системд шинэ хэрэглэгчийн бүртгэл үүсгэнэ үү.</p>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label htmlFor="fullName" style={styles.label}>
              Бүтэн нэр
            </label>
            <input
              id="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Бат-Эрдэнэ"
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="email" style={styles.label}>
              Имэйл
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="password" style={styles.label}>
              Нууц үг
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Бүртгэж байна..." : "Бүртгүүлэх"}
          </button>
        </form>

        <div style={styles.footerText}>
          Аль хэдийн бүртгэлтэй юу?{" "}
          <Link href="/login" style={styles.link}>
            Нэвтрэх
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    minHeight: "65vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    borderRadius: "12px",
    padding: "2rem",
    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
    border: "1px solid #e2e8f0",
  },
  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    margin: "0 0 0.35rem 0",
    color: "#111f3c",
  },
  subtitle: {
    fontSize: "0.9rem",
    color: "#64748b",
    margin: "0 0 1.5rem 0",
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    color: "#b91c1c",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    padding: "0.65rem 0.85rem",
    fontSize: "0.875rem",
    marginBottom: "1rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#1e293b",
  },
  input: {
    width: "100%",
    padding: "0.65rem 0.85rem",
    fontSize: "0.95rem",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    outline: "none",
    boxSizing: "border-box",
  },
  button: {
    marginTop: "0.5rem",
    width: "100%",
    padding: "0.75rem 1rem",
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "#ffffff",
    backgroundColor: "#111f3c",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  footerText: {
    marginTop: "1.25rem",
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#475569",
  },
  link: {
    color: "#111f3c",
    fontWeight: 600,
    textDecoration: "underline",
  },
};