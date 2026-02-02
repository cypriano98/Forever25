import svgPaths from "./svg-8z5fuv6goc";
import imgImage from "figma:asset/caf7790b77b3605479198f9057773233d7067e24.png";
import imgLayer11 from "figma:asset/859a15c4f66384b7357b0160e3a544c11dd99b93.png";
import imgLayer21 from "figma:asset/adf2df31edb93441f35cf91f733ab1e55d3eeccf.png";

function Image() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[24px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage} />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white content-stretch flex h-[144.002px] items-center p-[8px] relative rounded-[32px] shadow-[0px_0px_40px_0px_rgba(0,0,0,0.1)] w-[150.233px]">
      <Image />
    </div>
  );
}

function Cake() {
  return (
    <div className="absolute contents left-[257px] top-[-44px]" data-name="Cake">
      <div className="absolute h-[154px] left-[257px] top-[-44px] w-[128px]" data-name="Layer 1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLayer11} />
      </div>
      <div className="absolute h-[140px] left-[263px] top-[-37px] w-[116px]" data-name="Layer 2 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLayer21} />
      </div>
    </div>
  );
}

function Pen() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="pen-01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="pen-01">
          <path d={svgPaths.p2dc21330} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M11.25 5.41667L14.5833 8.75" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#e0115f] content-stretch flex gap-[8px] items-center left-[calc(50%+0.5px)] pl-[24px] pr-[32px] py-[16px] rounded-[16px] top-[680px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#cc0f57] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_3px_0px_0px_#cc0f57]" />
      <Pen />
      <p className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-white">Write Oby a message</p>
    </div>
  );
}

export default function LeftSide() {
  return (
    <div className="relative size-full" data-name="Left side">
      <div className="absolute flex h-[189.725px] items-center justify-center left-[53px] top-[83px] w-[193.175px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[-21.95deg]">
          <Frame />
        </div>
      </div>
      <p className="absolute font-['Instrument_Serif:Italic',sans-serif] italic leading-[normal] left-[calc(50%-165.5px)] text-[#3a3a3a] text-[64px] top-[536px]">Oby Ezedunka</p>
      <p className="absolute font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%-75.5px)] text-[#3a3a3a] text-[20px] top-[622px]">COO, Phreetech</p>
      <Cake />
      <Button />
      <div className="-translate-y-1/2 absolute h-[112.89px] left-[395.64px] top-[calc(50%-235.97px)] w-[183.169px]" data-name="Happy  Birthday">
        <div className="absolute inset-[-8.85%_-5.46%_-8.86%_-5.46%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 203.168 132.886">
            <g id="Happy â¨Birthday">
              <mask fill="black" height="133" id="path-1-outside-1_98_91" maskUnits="userSpaceOnUse" width="204" x="-0.000444412" y="-0.00389481">
                <rect fill="white" height="133" width="204" x="-0.000444412" y="-0.00389481" />
                <path d={svgPaths.p11585500} />
              </mask>
              <path d={svgPaths.p11585500} mask="url(#path-1-outside-1_98_91)" stroke="var(--stroke-0, white)" strokeWidth="20" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}