// موج متحرك بعرض الصفحة (موجتين: أزرق وبنفسجي)
const A = "c120-40 240-40 360 0s240 40 360 0";
const B = "c120 35 240 35 360 0s240-35 360 0";
const layer = "absolute bottom-[-12px] left-0 block h-[calc(100%+12px)] w-[200%]";

export default function Waves() {
  return (
    <div aria-hidden="true" className="relative ml-[calc(50%-50vw)] mt-2 h-16 w-screen overflow-hidden sm:h-24">
      <svg className={`out-wave1 ${layer}`} viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={`M0 60${A}${A}${A}${A}V120H0Z`} className="fill-alex-blue" opacity=".45" />
      </svg>
      <svg className={`out-wave2 ${layer}`} viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={`M0 85${B}${B}${B}${B}V120H0Z`} className="fill-royal-purple" />
      </svg>
    </div>
  );
}
