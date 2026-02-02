import svgPaths from "./svg-o77sf45vtk";

function VolumeLow() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="volume-low">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="volume-low">
          <path d={svgPaths.p3fc16300} id="Vector" stroke="var(--stroke-0, #5B5B5B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2aa72b00} id="Vector_2" stroke="var(--stroke-0, #5B5B5B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

export default function Volume() {
  return (
    <div className="bg-white content-stretch flex items-center p-[16px] relative rounded-[40px] size-full" data-name="Volume">
      <VolumeLow />
    </div>
  );
}