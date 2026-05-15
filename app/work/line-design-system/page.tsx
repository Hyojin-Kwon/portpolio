import Link from "next/link";

export const metadata = {
  title: "LINE Design System — Hyo",
};

export default function LineDesignSystemCase() {
  return (
    <main>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 40px",
        }}
      >
        <Link href="/" className="nav-link">
          ← Index
        </Link>
        <span className="t-meta">03 / 04</span>
      </nav>

      <hr className="section-divider" />

      <section style={{ padding: "64px 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "24px",
            marginBottom: "48px",
          }}
        >
          <div>
            <span className="t-meta">Status</span>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-body)",
                marginTop: "10px",
                marginBottom: 0,
              }}
            >
              Active
            </p>
          </div>
          <div>
            <span className="t-meta">Role</span>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-body)",
                marginTop: "10px",
                marginBottom: 0,
              }}
            >
              디자인 · 운영
            </p>
          </div>
          <div>
            <span className="t-meta">Period</span>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-body)",
                marginTop: "10px",
                marginBottom: 0,
              }}
            >
              Ongoing
            </p>
          </div>
        </div>

        <h1 className="t-case-title">LINE Design System</h1>
        <p className="t-case-sub" style={{ marginTop: "20px" }}>
          제품 UI의 기반 · AI 시대의 디자인 언어로
        </p>

        <div className="label-content" style={{ marginTop: "80px" }}>
          <div />
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-meta)",
              margin: 0,
            }}
          >
            준비 중
          </p>
        </div>
      </section>

      <hr className="section-divider" />

      <footer style={{ padding: "32px 40px" }}>
        <Link href="/" className="nav-link">
          ← Index
        </Link>
      </footer>
    </main>
  );
}
