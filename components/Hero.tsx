import Image from "next/image";
import Contacts from "./Contacts";

const metrics = [
  ["256개", "XSS 출력 이스케이프를 적용한 JSP"],
  ["9 → 0회", "메인 요청당 최대 외부 API 호출"],
  ["26 → 0.2초", "신청서 목록 쿼리 (개발 DB)"],
  ["311건", "9개월간 처리한 문의와 등록 심사"],
];

export default function Hero() {
  return (
    <section id="about" className="scroll-mt-16 bg-[#0a1221] text-white">
      <div className="mx-auto max-w-[1120px] px-4 pt-16 pb-16 md:pt-22">
        <div className="flex flex-col-reverse items-center gap-12 md:flex-row md:gap-16">
          <div className="flex-1 space-y-6">
            <span className="inline-block rounded-full bg-blue-600/20 px-3.5 py-1.5 text-[13px] font-bold text-sky-300">
              백엔드 개발자 | Java, Spring
            </span>
            <h1 className="text-4xl font-bold leading-[1.35] break-keep md:text-5xl">
              운영 중인 서비스를 지키면서 개선하는
              <br />
              백엔드 개발자 정우진입니다.
            </h1>
            <p className="max-w-[736px] text-lg leading-relaxed text-slate-300 break-keep">
              KISTI 국가슈퍼컴퓨팅센터 웹 시스템 3종을 2년 7개월간 개발하고 운영했습니다. 2026년 3월부터는
              3종의 개발과 운영을 전담하며 현업 담당자와 직접 협의했습니다. 화면, 서버 로직, SQL을 함께 추적해 같은 문제가 다시 생기지 않는 자리를 고칩니다.
            </p>
            <Contacts />
          </div>
          <Image
            src="/profile.jpg"
            alt="정우진 프로필 사진"
            width={260}
            height={326}
            priority
            className="h-[326px] w-[260px] rounded-[20px] object-cover"
          />
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {metrics.map(([n, l]) => (
            <div key={n} className="rounded-[14px] border border-white/12 bg-white/6 px-6 py-5">
              <p className="text-3xl font-bold">{n}</p>
              <p className="mt-1.5 text-sm text-slate-300 break-keep">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
