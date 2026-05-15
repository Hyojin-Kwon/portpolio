import Link from "next/link";

export const metadata = {
  title: "LINE AD Guideline — Hyo",
};

export default function LineADGuidelineCase() {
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
        <span className="t-meta">02 / 04</span>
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
              Live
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
              기획 · 디자인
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
              2022 — 2024
            </p>
          </div>
        </div>

        <h1 className="t-case-title">LINE AD Guideline</h1>
        <p className="t-case-sub" style={{ marginTop: "20px" }}>
          LINE 앱 내 광고 패턴 시스템 정립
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
