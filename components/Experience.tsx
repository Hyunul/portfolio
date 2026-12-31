import Section from "./Section";

const bullets = [
  "시스템 3종 운영 전담 (2026.03 ~): 개발과 운영을 맡아 현업 담당자 5명과 직접 협의하고, 문의와 등록 심사 311건 처리 (2026.04 ~ 12)",
  "조회 성능 개선 (2025.11 ~ 2026.10): 많은 행에 반복하던 서브쿼리, 복호화, 조인을 뒤로 옮기거나 제거. 개발 DB 기준 쿼리 실행 시간을 평가관리 약 2분 40초 → 3.6초, 신청서 목록 26초 → 0.2초, 계정조회 약 1분 → 9.4초로 단축",
  "결제 취소 상태 관리: 취소 후 결제, 수입, 계약, 구좌 4개 테이블의 상태 변경을 한 트랜잭션으로 처리해 월평균 약 4건의 수기 수정을 화면 처리로 대체",
  "슈퍼컴퓨터 6호기(한강) 도입 대응 (2026.08 ~ 2026.11): 호기별 신청 제한, 신청서 번호, 계약서식 분리, 가점 반영을 개발해 2026.09.16 신청 페이지 오픈. 요금, 모니터링, REST API 전환과 유지보수 브랜치 54개 파일 trunk 병합",
  "평가관리 기능개선 (2025.07 ~ 2026.02, 주요 개발자): 따로 관리되던 평가위원 배정, 메일, 진행상태를 한 흐름으로 연결하고, 배정 화면에서 3명 초과 배정을 막고 동일 소속기관은 확인 후 배정",
  "데이터 오류 해결: 재신청 후 승인된 계약이 목록에서 빠지던 문제는 조인 기준 변경으로, 지원분야 수정 시 하위 데이터가 지워지던 문제는 전달 방식 변경과 트랜잭션 적용으로 해결",
  "웹 취약점 지적사항 조치 (2025.07 ~ 2026.08, 2026년 조치 전담): 공통 함수로 JSP 256개에 XSS 출력 이스케이프를 적용하고, XXE 방어, 주요 요청의 CSRF 토큰 검증, Q&A 첨부 삭제 경로와 작성자 검증, 로그인 제한 추가",
  "메인 사용현황 조회 구조 개선 (2026.01, 2026.05): 접속마다 최대 9회 호출하던 외부 API 7종을 1분 주기 수집 캐시로 전환하고 엔드포인트별 장애 격리와 timeout, 직전 데이터 유지 적용",
  "R&D 혁신지원 신청서 고도화 (2025.03 ~ 2025.11): 연구 키워드, AI 활용, 재직증명서 등 신규 항목 추가",
  "통계 정합성 개선 (2024.12, 2026.04): 담당자 평가현황의 과제 수 집계를 바로잡고 집계 SQL 3개를 1개로 통합, 종합통계 5개 화면의 조회 기간 계산 오류 수정",
];

const education = [
  { date: "2022.03 ~ 2024.02", title: "한밭대학교 컴퓨터공학과", sub: "편입, 졸업 (3.48/4.5)" },
  { date: "2026.06", title: "ADsP", sub: "한국데이터산업진흥원" },
  { date: "2025.12", title: "정보처리기사", sub: "한국산업인력공단" },
  { date: "2021.10", title: "네트워크관리사 2급", sub: "한국정보통신자격협회" },
];

export default function Experience() {
  return (
    <Section id="experience" eyebrow="EXPERIENCE" title="경력">
      <div className="rounded-2xl border border-slate-200 p-6 md:p-9 dark:border-gray-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-[22px] font-bold text-slate-900 dark:text-white">(주)카이런소프트 | 개발팀 연구개발 사원</h3>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[13px] font-bold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
            2024.06 ~ 2026.12
          </span>
        </div>
        <p className="mt-4 text-[15px] text-slate-500 dark:text-slate-400 break-keep">
          KISTI 국가슈퍼컴퓨팅센터 웹 시스템 3종: 사용자 포털(KSC), 평가관리 백오피스(ESCORT), 계정/계약/결제 관리(SOS)
        </p>
        <ul className="mt-4 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="flex gap-3 text-base leading-[1.7] text-slate-600 dark:text-slate-300 break-keep">
              <span className="text-slate-400">–</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="EDUCATION & CERTIFICATES" title="학력과 자격" tinted>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {education.map((e) => (
          <div key={e.title} className="rounded-[14px] border border-slate-200 bg-white p-5.5 dark:border-gray-800 dark:bg-gray-950">
            <p className="text-[13px] font-bold text-blue-600 dark:text-blue-400">{e.date}</p>
            <p className="mt-1.5 text-[17px] font-bold text-slate-900 dark:text-white">{e.title}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{e.sub}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
