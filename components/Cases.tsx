import Section from "./Section";

const cases = [
  {
    title: "최대 2분 40초 걸리던 관리자 목록 쿼리 3종 개선",
    meta: "ESCORT, SOS | 2025.11, 2025.12, 2026.10",
    problem:
      "화면에는 10건만 보이는데 안쪽 쿼리가 더 많은 행에 서브쿼리와 복호화를 반복했고, 평가관리 목록은 키워드 조인으로 행이 늘어난 뒤 다시 묶였습니다. 신청서 목록의 서브쿼리 12개와 계정조회의 복호화를 바깥 쿼리로 옮기고, 불필요한 담당자와 키워드 조인을 제거했습니다.",
    result: "평가관리 약 2분 40초 → 3.6초, 신청서 목록 26초 → 0.2초, 계정조회 약 1분 → 9.4초 (개발 DB, 검색조건 없이 첫 10건 조회)",
  },
  {
    title: "결제 취소 후 수기로 맞추던 상태를 한 트랜잭션으로 처리",
    meta: "SOS",
    problem:
      "결제를 취소하면 결제, 수입, 계약, 구좌 4개 테이블의 상태를 수기로 고쳐야 했습니다. 화면에서 취소 상태를 처리하도록 만들고, 네 테이블의 변경을 한 트랜잭션으로 묶었습니다.",
    result: "월평균 약 4건의 수기 수정을 화면 처리로 대체",
  },
  {
    title: "웹 취약점 진단 지적사항을 공통 함수로 표준화",
    meta: "KSC, ESCORT, SOS | 2025.07 ~ 2026.08",
    problem:
      "XSS 출력 지점이 JSP 200개 이상에 흩어져 있어 화면별 수정으로는 누락과 재발을 막기 어려웠습니다. 기존 escape 함수에 JavaScript용 escape와 sanitize 함수를 더해 화면에 일괄 적용하고, 주요 요청에 CSRF 토큰 검증을, Q&A에 작성자와 첨부 삭제 경로 검증을 추가했습니다.",
    result: "JSP 256개에 XSS 출력 이스케이프 적용, 미사용 페이지 47개 삭제",
  },
  {
    title: "외부 API 장애가 메인 화면으로 번지는 구조 개선",
    meta: "KSC | 2026.01, 2026.05",
    problem:
      "메인 접속마다 외부 REST API 7종을 최대 9회 호출해 API 응답 속도에 영향을 받았습니다. 1분 주기 수집 스케줄러와 메모리 캐시로 바꾸고, 이후 한 API의 예외로 전체 갱신이 멈추지 않도록 엔드포인트별로 예외를 격리했습니다.",
    result: "메인 요청당 외부 API 호출 최대 9회 → 0회, 연결 5초와 읽기 10초 timeout과 직전 데이터 유지 적용",
  },
  {
    title: "담당자 평가현황 과제 수 오집계 수정",
    meta: "ESCORT | 2024.12, 2026.04",
    problem:
      "총 과제 수를 구하는 쿼리가 담당자 배정 테이블까지 조인해 배정 상태에 따라 과제 수가 달라질 수 있었습니다. 불필요한 조인을 제거하고, 따로 실행하던 집계 쿼리를 하나로 합쳤습니다.",
    result: "집계 SQL 3개 → 1개, 종합통계 5개 화면에서 1년을 13개월로 계산하던 오류 수정",
  },
  {
    title: '"알 수 없는 오류"의 원인을 찾아 해결',
    meta: "SOS | 2025.03",
    problem:
      "netgroup 등록 시 원인 없는 오류만 노출됐습니다. 화면 요청부터 매퍼까지 호출 흐름을 역추적해, 목록이 비어 있을 때 화면이 페이지 번호를 0으로 보내 음수 인덱스가 만들어지는 것을 찾았습니다.",
    result: "화면의 잘못된 페이지 값을 고쳐 해결, LDAP ID 조회에 등록일시 조건 추가",
  },
];

export default function Cases() {
  return (
    <Section id="cases" eyebrow="PROBLEM SOLVING" title="문제 해결 사례" tinted>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {cases.map((c, i) => (
          <article key={c.title} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-7 dark:border-gray-800 dark:bg-gray-950">
            <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="text-xl font-bold leading-snug text-slate-900 dark:text-white break-keep">{c.title}</h3>
            <p className="text-[13px] font-medium text-slate-500">{c.meta}</p>
            <p className="text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300 break-keep">{c.problem}</p>
            <p className="mt-auto rounded-[10px] bg-blue-50 px-4 py-3 text-sm font-medium leading-relaxed text-blue-600 dark:bg-blue-900/30 dark:text-blue-300 break-keep">
              {c.result}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
