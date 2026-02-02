import svgPaths from "./svg-u7inytekjw";
import imgPxl2024053014133332321 from "figma:asset/f4c1ec2769f9bba85a07e4d5b123ee3a04004f69.png";

function Image() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px overflow-clip relative" data-name="Image" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\'0 0 544 824\' xmlns=\'http://www.w3.org/2000/svg\' preserveAspectRatio=\'none\'><rect x=\'0\' y=\'0\' height=\'100%\' width=\'100%\' fill=\'url(%23grad)\' opacity=\'1\'/><defs><radialGradient id=\'grad\' gradientUnits=\'userSpaceOnUse\' cx=\'0\' cy=\'0\' r=\'10\' gradientTransform=\'matrix(2.9767e-14 57.45 -57.45 6.492e-14 272 412)\'><stop stop-color=\'rgba(224,17,95,1)\' offset=\'0\'/><stop stop-color=\'rgba(173,13,73,1)\' offset=\'0.5\'/><stop stop-color=\'rgba(122,9,52,1)\' offset=\'1\'/></radialGradient></defs></svg>')" }}>
      <div className="absolute h-[1172px] left-[-137px] top-[-109px] w-[883px]" data-name="PXL_20240530_141333323~2 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPxl2024053014133332321} />
      </div>
      <div className="absolute bg-gradient-to-b from-[19.539%] from-[rgba(34,196,204,0.9)] h-[824px] left-0 to-[45.449%] to-[rgba(39,226,235,0)] top-0 w-[544px]" data-name="PXL_20240530_141333323~2 2" />
      <p className="absolute font-['Instrument_Serif:Italic',sans-serif] italic leading-[normal] left-[calc(50%-247px)] text-[120px] text-white top-[9px]">#Forever25</p>
      <div className="-translate-x-full absolute font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%+242px)] text-[20px] text-right text-white top-[147px] w-[170px] whitespace-pre-wrap">
        <p className="mb-0">{`40 Years `}</p>
        <p>of Awesomeness</p>
      </div>
      <p className="absolute font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%-235px)] text-[20px] text-shadow-[0px_0px_100px_rgba(0,0,0,0.2)] text-white top-[141px] w-[155px] whitespace-pre-wrap">40 things we love about Oby</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-[#668db7] content-stretch flex inset-[0.1%_0.3%_4.19%_10.31%] items-center p-[8px]">
      <Image />
    </div>
  );
}

function Left() {
  return (
    <div className="absolute h-[876.24px] left-[0.56px] top-[0.87px] w-[64.08px]" data-name="Left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64.08 876.24">
        <g id="Left">
          <path d={svgPaths.p3dd66400} fill="var(--fill-0, #6B96C0)" id="Vector" />
          <path d={svgPaths.p2468dbe0} id="Vector_2" stroke="var(--stroke-0, #5C80A6)" strokeMiterlimit="10" />
          <path d={svgPaths.p13a7be00} id="Vector_3" stroke="var(--stroke-0, #5C80A6)" strokeMiterlimit="10" />
          <path d={svgPaths.p34d84480} id="Vector_4" stroke="var(--stroke-0, #5C80A6)" strokeMiterlimit="10" />
          <path d={svgPaths.pa733300} id="Vector_5" stroke="var(--stroke-0, #5C80A6)" strokeMiterlimit="10" />
          <path d={svgPaths.pf0550a0} id="Vector_6" stroke="var(--stroke-0, #5C80A6)" strokeMiterlimit="10" />
        </g>
      </svg>
    </div>
  );
}

function Bottom() {
  return (
    <div className="absolute h-[36.25px] left-[1.86px] top-[840.86px] w-[622.7px]" data-name="Bottom">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 622.7 36.25">
        <g id="Bottom">
          <path d={svgPaths.p1580f100} fill="var(--fill-0, #5C80A6)" id="Vector" />
          <path d="M611.95 6.20996H52.0299" id="Vector_2" stroke="var(--stroke-0, #6B96C0)" strokeMiterlimit="10" />
          <path d="M601.28 12.3699H41.36" id="Vector_3" stroke="var(--stroke-0, #6B96C0)" strokeMiterlimit="10" />
          <path d="M590.61 18.53H30.6799" id="Vector_4" stroke="var(--stroke-0, #6B96C0)" strokeMiterlimit="10" />
          <path d="M579.96 24.6799H20.0299" id="Vector_5" stroke="var(--stroke-0, #6B96C0)" strokeMiterlimit="10" />
          <path d="M569.29 30.8401H9.35999" id="Vector_6" stroke="var(--stroke-0, #6B96C0)" strokeMiterlimit="10" />
        </g>
      </svg>
    </div>
  );
}

export default function MemoryCard() {
  return (
    <div className="relative size-full" data-name="Memory Card">
      <Frame />
      <Left />
      <Bottom />
    </div>
  );
}