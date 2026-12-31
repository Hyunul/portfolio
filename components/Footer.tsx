import Contacts from "./Contacts";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-[#0a1221] py-18 text-center text-white">
      <h2 className="text-[28px] font-bold">함께 일할 기회를 기다립니다</h2>
      <Contacts className="mt-6 justify-center px-4" />
      <p className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} Woojin Jung</p>
    </footer>
  );
}
