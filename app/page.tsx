import Link from "next/link";

const works = [
  {
    num: "01",
    title: "LYP Premium",
    desc: "멤버십 전체 UX 가이드라인 · CTR 100배 개선",
    status: "Live",
    year: "2024",
    href: "/work/lyp-premium",
  },
  {
    num: "02",
    title: "LINE AD Guideline",
    desc: "LINE 앱 내 광고 패턴 시스템 정립",
    status: "Live",
    year: "2022 — 2024",
    href: "/work/line-ad-guideline",
  },
  {
    num: "03",
    title: "LINE Design System",
    desc: "제품 UI의 기반 · AI 시대의 디자인 언어로",
    status: "Active",
    year: "Ongoing",
    href: "/work/line-design-system",
  },
  {
    num: "04",
    title: "AI × Design",
    desc: "UX Review · Design Ready · 플러그인 2종",
    status: "Active",
    year: "2024 —",
    href: "/work/ai-design",
  },
];

export default function Home() {
  return (
    <main>
      {/* ── Cover ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "40px",
        }}
      >
        {/* Top meta: 3-column */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "24px",
          }}
        >
          {/* About */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span className="t-meta">About</span>
            <span
              style={{
                fontSize: "14px",
                color: "var(--text-body)",
                marginTop: "10px",
              }}
            >
              Hyo · 시니어
            </span>
            <span style={{ fontSize: "14px", color: "var(--text-body)" }}>
              프로덕트 디자이너
            </span>
            <span style={{ fontSize: "14px", color: "var(--text-body)" }}>
              LY Corporation (LINE)
            </span>
            <span style={{ fontSize: "14px", color: "var(--text-sub)" }}>
              2024 — 2026
            </span>
          </div>

          {/* Currently */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span className="t-meta">Currently</span>
            <span
              style={{
                fontSize: "14px",
                color: "var(--text-body)",
                marginTop: "10px",
              }}
            >
              LINE Music Premium
            </span>
            <span style={{ fontSize: "14px", color: "var(--text-body)" }}>
              Calendar PH2
            </span>
            <span style={{ fontSize: "14px", color: "var(--text-body)" }}>
              Design System
            </span>
          </div>

          {/* Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span className="t-meta">Links</span>
            <a
              href="mailto:hello@hyo.design"
              className="text-link"
              style={{ marginTop: "10px" }}
            >
              email ↗
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              linkedin ↗
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              twitter ↗
            </a>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ padding: "80px 0" }}>
          <h1 className="t-hero">
            서비스를
            <br />
            설계하고,
            <br />
            디자인하고,
            <br />
            솔루션을 만듭니다.
          </h1>
        </div>

        {/* Bottom */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.85",
              color: "var(--text-sub)",
              margin: 0,
            }}
          >
            디자인 시스템이 AI 시대의
            <br />
            디자인 언어가 되는 방향을
            <br />
            고민하고 있습니다.
          </p>
          <span className="t-meta" style={{ textAlign: "right" }}>
            HYO / PORTFOLIO 2026
          </span>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── Selected Work ── */}
      <section id="work" style={{ padding: "64px 40px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "4px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              color: "var(--text-strong)",
              fontWeight: 500,
            }}
          >
            Selected work
          </span>
          <span
            style={{
              fontSize: "14px",
              color: "var(--text-meta)",
              fontFamily: "var(--font-inter), Inter, sans-serif",
            }}
          >
            2022 — 2026
          </span>
        </div>

        <div>
          {works.map((work) => (
            <Link key={work.num} href={work.href} className="work-row">
              <span
                className="t-meta"
                style={{ paddingTop: "3px", display: "block" }}
              >
                {work.num}
              </span>
              <div>
                <div className="t-work-title">{work.title}</div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "var(--text-sub)",
                    marginTop: "6px",
                  }}
                >
                  {work.desc}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{ fontSize: "14px", color: "var(--text-strong)" }}
                >
                  {work.status}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-meta)",
                    marginTop: "6px",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    letterSpacing: "0.02em",
                  }}
                >
                  {work.year}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── About ── */}
      <section id="about" style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">About</span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>
              LY Corporation의 Platform Product Design 팀에서 시니어 디자이너로
              일하고 있습니다. LINE의 프로덕트, 디자인 시스템, AI 도구를 함께
              다룹니다.
            </p>
            <p>
              <strong>서비스를 설계하고, 디자인하고, 솔루션을 만듭니다.</strong>{" "}
              디자인만 하는 디자이너가 아니라, 팀의 마찰을 도구로 푸는 사람이
              되려고 합니다. Figma 플러그인, AI 도구를 직접 만들고 운영합니다.
            </p>
            <p>
              디자인 시스템이 단순한 컴포넌트 라이브러리가 아니라 AI 시대의
              디자인 언어가 되어야 한다고 믿고, 그 방향으로 무엇이 가능한지
              계속 실험하고 있습니다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── Footer ── */}
      <footer id="contact" style={{ padding: "64px 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "24px",
          }}
        >
          {/* Contact */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "8px" }}
          >
            <span className="t-meta" style={{ marginBottom: "4px" }}>
              Contact
            </span>
            <a href="mailto:hello@hyo.design" className="text-link">
              hello@hyo.design ↗
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              linkedin ↗
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              twitter ↗
            </a>
          </div>

          {/* Index */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "8px" }}
          >
            <span className="t-meta" style={{ marginBottom: "4px" }}>
              Index
            </span>
            <Link href="/#work" className="text-link">
              Work
            </Link>
            <Link href="/#about" className="text-link">
              About
            </Link>
            <Link href="/#contact" className="text-link">
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <div>
            <span className="t-meta">© Hyo 2026</span>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-meta)",
                marginTop: "12px",
                marginBottom: 0,
              }}
            >
              Portfolio
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
