import Link from "next/link";

export const metadata = {
  title: "AI × Design — Hyo",
  description:
    "디자인 시스템과 리서치 워크플로우에 AI를 끼워 넣은 실험. UX Review with AI, Design Ready 플러그인.",
};

export default function AIDesignCase() {
  return (
    <main>
      {/* ── Nav ── */}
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
        <span className="t-meta">04 / 04</span>
      </nav>

      <hr className="section-divider" />

      {/* ── Header ── */}
      <section style={{ padding: "64px 40px" }}>
        {/* Meta 3-column */}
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
              사내 운영 중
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
              기획 · 디자인 · 구현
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
              2024 — 진행 중
            </p>
          </div>
        </div>

        <h1 className="t-case-title">AI × Design</h1>
        <p className="t-case-sub" style={{ marginTop: "20px" }}>
          디자인 시스템과 리서치 워크플로우에 AI를 끼워 넣은 실험
        </p>
      </section>

      <hr className="section-divider" />

      {/* ── 02 Background ── */}
      <section style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">02</span>
            <span className="t-meta" style={{ marginTop: "4px" }}>
              Background
            </span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>
              팀을 리딩하면서 자연스럽게 도달한 질문이었다.{" "}
              <strong>AI 시대에 팀의 업무 효율성을 어떻게 높일 것인가.</strong>{" "}
              두 가지 방향에서 답을 찾았다.
            </p>
            <p>
              <strong>첫째, 리서치와 검증의 효율성.</strong> 가설을 검증할
              때마다 리서치 일정을 기다리는 일은 시간과 비용을 크게 소모한다.
              시니어 프로덕트 디자이너는 더 이상 UX와 리서치를 전문 부서에만
              의존할 수 없는 시대에 와 있다. 전문 부서와의 협업은 여전히
              중요하지만, 디자이너가 1차 검증까지 커버할 수 있어야 하고, 그
              영역을 AI가 보조할 수 있다고 보았다.
            </p>
            <p>
              <strong>둘째, 디자인-개발 전달의 효율성.</strong> 개발 가이드를
              전달할 때 정리되지 않은 레이어를 다시 손봐야 했고, AI로
              프로토타입을 코드화하려고 했을 때는 디자인이 정돈되어 있지 않으면{" "}
              <strong>
                기존 프로토파이 같은 도구보다 오히려 몇 배의 시간이 들었다.
              </strong>{" "}
              AI 시대에 디자인이 빨라질 거라 기대했는데, 실제로는 디자인이
              충분히 정리되어 있어야만 AI도 빨라진다는 사실을 알게 되었다.
            </p>
            <p>
              디자인 시스템을 오래 운영해온 입장에서 더 큰 확신도 있었다.{" "}
              <strong>
                디자인 시스템이 단순히 컴포넌트 라이브러리 수준에 머물러서는
                안 된다. AI 시대에 디자인 시스템은 AI가 이해하는 디자인 언어가
                되어야 한다.
              </strong>{" "}
              그 방향으로 진화하지 못하면 결국 도태된다.
            </p>
            <p>
              더 근본적인 답은 컴포넌트의 코드화라는 걸 알았지만, 그건
              단기간에 실행되기 어려운 큰 과제였고 디자인 조직 단독으로 풀 수
              있는 일도 아니었다. 그래서 본질적 해결을 기다리는 대신,{" "}
              <strong>
                지금 디자이너들이 부딪히는 마찰을 지금 줄일 수 있는 방법
              </strong>
              을 찾기로 했다. 그것이 UX Review with AI와 Design Ready였다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 03 Problem ── */}
      <section style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">03</span>
            <span className="t-meta" style={{ marginTop: "4px" }}>
              Problem
            </span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>02에서 짚은 두 가지 방향은 각각 구체적인 문제로 좁혀진다.</p>
            <p>
              <strong>리서치 효율성 측면.</strong> AI에게 사용자 검증을 시켜보면
              결과의 신뢰도를 가늠하기 어렵다. 너무 풀어두면 AI가 답을
              만들어내는 것처럼 보이고, 너무 좁히면 도구로서 쓸모가 없다.
              디자이너가 1차 검증에 쓸 수 있으려면{" "}
              <strong>
                &#34;무엇을 할 수 있고 무엇을 할 수 없는가&#34;의 경계가 명확한
                도구
              </strong>
              가 필요했다.
            </p>
            <p>
              <strong>디자인-개발 전달 측면.</strong> AI에게 디자인을 보여주고
              코드를 만들게 하면 디자인 시스템을 모른다. 일관성 없는 결과물이
              나온다. 컴포넌트가 코드로 codify되지 않은 상황에서, AI가 우리
              디자인 시스템을 &#34;알아듣게&#34; 만들 수 있는 차선의 방법이
              필요했다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 04-A UX Review with AI ── */}
      <section style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">04-A</span>
            <span className="t-meta" style={{ marginTop: "4px" }}>
              UX Review
            </span>
            <span className="t-meta">with AI</span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>
              시니어 프로덕트 디자이너가 1차 검증을 직접 커버할 수 있도록, AI에게
              사용자 페르소나를 입혀 디자인을 검토하게 하는 플러그인. UX Review,
              A/B 비교, Usability Check 세 가지 탭으로 구성.
            </p>
            <p>
              <strong>접근</strong>
            </p>
            <p>
              가장 중요한 결정은{" "}
              <strong>무엇을 만들지가 아니라 무엇을 만들지 않을지</strong>였다.
            </p>
            <p>
              초기에는 &#34;1,000명 / 5,000명 / 10,000명&#34; 같은 샘플 사이즈
              셀렉터를 두는 안을 검토했지만 삭제했다. 통계적 유효성을 흉내내는
              인상을 줄 수 있고, 그건 도구의 신뢰도를 결국 떨어뜨린다. 같은
              이유로 A/B 비교 섹션의 제목을 &#34;페르소나 선택 비율
              추정&#34;에서 &#34;AI 기반 페르소나 경향 분석&#34;으로 바꿨다.
              숫자처럼 보이는 결과를 숫자처럼 다루지 않게 하는 장치였다.
            </p>
            <p>
              조직 안에서는 &#34;AI가 리서치를 대체할 수 있다&#34;는 기대가
              있었지만, 이 도구를{" "}
              <strong>
                &#34;방향을 좁히는 도구지, 답을 주는 도구가 아니다&#34;
              </strong>
              라는 명시적 reliability ceiling 위에 올렸다. 실 사용자 접근은
              여전히 리서치 팀을 거쳐야 한다는 조직적 제약과도 일치하는
              설계였다.
            </p>
            <p>
              Usability Check 탭에는 사내 리서치팀 동료가 만든 archetype 로직을
              협업으로 결합했다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 04-B Design Ready ── */}
      <section style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">04-B</span>
            <span className="t-meta" style={{ marginTop: "4px" }}>
              Design Ready
            </span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>
              디자인이 정리되지 않은 채로는 개발 전달도, AI 기반 프로토타입
              제작도 시간이 배로 든다. Design Ready는{" "}
              <strong>
                &#34;디자인이 다음 단계로 갈 준비가 되어 있는가&#34;
              </strong>
              를 검증하는 플러그인이다. Health Check / Semantic Naming / Code
              Readiness 세 가지 탭으로 구성.
            </p>
            <p>
              <strong>접근</strong>
            </p>
            <p>
              처음에는 &#34;LDS 컴포넌트 lint&#34;라는 이름으로 시작했지만,
              조직 안에서 &#34;디자인 시스템 준수율&#34; 같은 지표는 잘 작동하지
              않는다는 걸 알고 있었다. 그래서 도구의 정체성을{" "}
              <strong>&#34;Design-to-Code 파이프라인의 품질 게이트&#34;</strong>
              로 다시 잡았다. 같은 검증을 하더라도, 리더십이 반응하는 언어는
              디자인 시스템 메트릭이 아니라 코드 출력 품질이었다.
            </p>
            <p>
              검증의 무게중심도 다시 잡았다. 디자인이 시스템을 따랐는가가
              아니라,{" "}
              <strong>
                이 디자인을 AI에게 넘겼을 때 일관된 코드가 나올 만큼 정돈되어
                있는가.
              </strong>{" "}
              같은 문제처럼 보이지만 답하는 질문이 다르고, 그래서 보여주는
              결과의 모양도 달라진다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 05 Thesis ── */}
      <section style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">05</span>
            <span className="t-meta" style={{ marginTop: "4px" }}>
              Thesis
            </span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>
              두 플러그인은 다른 일을 하는 것처럼 보이지만 같은 가설 위에 있다.
            </p>
            <p>
              <strong>AI는 디자인 워크플로우의 답이 아니라 필터다.</strong>{" "}
              디자인 시스템은 그 필터가 작동하기 위한 언어이고, 디자이너의
              판단은 여전히 마지막 단계에 있어야 한다.
            </p>
            <p>
              UX Review는 리서치 전 단계에서 가설을 좁히는 필터이고, Design
              Ready는 개발 전달 전 단계에서 디자인의 준비 상태를 가르는
              필터다. 둘 다 답을 주지 않고, 다음 단계로 갈지 말지를 판단하게
              해준다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── 06 Reflection ── */}
      <section style={{ padding: "64px 40px" }}>
        <div className="label-content">
          <div>
            <span className="t-meta">06</span>
            <span className="t-meta" style={{ marginTop: "4px" }}>
              배운 점
            </span>
            <span className="t-meta">+ 다음 단계</span>
          </div>
          <div style={{ maxWidth: "520px" }} className="prose">
            <p>
              <strong>배운 점 하나.</strong> AI 도구를 만드는 일에서 가장
              어려운 건 기능 설계가 아니라{" "}
              <strong>신뢰성의 경계를 정직하게 긋는 일</strong>이다. 도구가 할
              수 있는 것을 부풀리는 건 쉽고, 못 하는 것을 명시하는 건 어렵다.
              그런데 후자가 없으면 도구는 결국 신뢰를 잃는다.
            </p>
            <p>
              <strong>배운 점 둘.</strong> 디자인 시스템이 코드로 충분히
              codify되어 있지 않으면 AI는 일관된 결과를 만들지 못한다. Design
              Ready는 그 빈자리를 출력 검증으로 메우려는 시도지만, 본질적인
              해결은 컴포넌트 코드화 그 자체에 있다.
            </p>
            <p>
              <strong>
                그리고 이건 내가 오랫동안 안고 있는 질문이기도 하다.
              </strong>{" "}
              디자인 시스템은 AI 시대에 어떤 모습으로 존재해야 하는가.
              디자이너가 만드는 자산이 AI가 읽는 입력이 될 때, 우리는 무엇을
              어떻게 다시 정의해야 하는가. UX Review와 Design Ready는 이 큰
              질문에 대한 두 가지 부분 답이다. 답이 다 나온 건 아니다. 다만 그
              질문 위에서 계속 만들고 있다.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── Footer nav ── */}
      <footer style={{ padding: "32px 40px" }}>
        <Link href="/" className="nav-link">
          ← Index
        </Link>
      </footer>
    </main>
  );
}
