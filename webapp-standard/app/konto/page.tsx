"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { MOCK, getUser, signIn, signUp, signOut, myPurchases } from "@/lib/supabase";

export default function Konto() {
  const { lang, t } = useLang();
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [purchases, setPurchases] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = async () => {
    const u = await getUser();
    setUser(u);
    setPurchases(u ? await myPurchases() : []);
  };
  useEffect(() => { refresh(); }, []);

  const submit = async () => {
    setBusy(true); setErr("");
    const e = mode === "in" ? await signIn(email, pw) : await signUp(email, pw);
    setBusy(false);
    if (e) { setErr(e); return; }
    await refresh();
  };

  if (!user) {
    return (
      <section className="hero">
        <h1>{t.accountTitle}</h1>
        <p>{t.accountLoginText}</p>
        {MOCK ? <p className="buy-note" style={{ marginTop: 8 }}>{t.mockNote}</p> : null}
        <div className="account" style={{ maxWidth: 420, margin: "28px auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <input className="searchbox-input" type="email" placeholder="E-Mail" value={email} onChange={(e) => setEmail(e.target.value)}
            style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", color: "var(--text)", font: "inherit" }} />
          <input type="password" placeholder={t.password} value={pw} onChange={(e) => setPw(e.target.value)}
            style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", color: "var(--text)", font: "inherit" }} />
          {err ? <p className="buy-note" style={{ color: "#ff8da3" }}>{err}</p> : null}
          <button className="cta" disabled={busy || !email || !pw} onClick={submit}>
            {mode === "in" ? t.signIn : t.signUp}
          </button>
          <button className="cta ghost" onClick={() => setMode(mode === "in" ? "up" : "in")}>
            {mode === "in" ? t.toSignUp : t.toSignIn}
          </button>
        </div>
      </section>
    );
  }

  const owned = PRODUCTS.filter((p) => purchases.includes(p.slug));
  return (
    <>
      <section className="hero">
        <h1>{t.accountTitle}</h1>
        <p>{user.email}</p>
        <p style={{ marginTop: 12 }}>
          <button className="cta ghost" onClick={async () => { await signOut(); await refresh(); }}>{t.signOut}</button>
        </p>
      </section>
      <section className="gallery" style={{ paddingTop: 8 }}>
        {owned.length === 0 ? (
          <p className="buy-note">{t.noPurchases}</p>
        ) : owned.map((p) => (
          <Link key={p.slug} href={`/skill/${p.slug}`} className="card">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(p.image)} alt={p.title[lang]} className="thumb" />
            ) : (
              <div className="thumb-fallback" style={{ background: p.color }}>★</div>
            )}
            <div className="body">
              <span className="title">{p.title[lang]}</span>
              <span className="badge new">{t.owned}</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
