import svgPaths from "./svg-df2h6bms4i";
import imgImage from "figma:asset/d19a4fa0d27aeee36f1c0aaeebd96bf061f1346c.png";
import imgLayer11 from "figma:asset/859a15c4f66384b7357b0160e3a544c11dd99b93.png";
import imgLayer21 from "figma:asset/adf2df31edb93441f35cf91f733ab1e55d3eeccf.png";
import imgSiteBg1 from "figma:asset/8aede5c7833fafc995cc0adfb9c3c2e07413a0ec.png";
import imgHeroImage1 from "figma:asset/84c7c306e51951735d1156c38b328655062882c0.png";

function VolumeOff() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="volume-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="volume-off">
          <path d={svgPaths.p1268aea0} id="Vector" stroke="var(--stroke-0, #5B5B5B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p15ce480} id="Vector_2" stroke="var(--stroke-0, #5B5B5B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.pba03e00} id="Vector_3" stroke="var(--stroke-0, #5B5B5B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p1ea90700} id="Vector_4" stroke="var(--stroke-0, #5B5B5B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Volume() {
  return (
    <div className="absolute bg-white content-stretch flex items-center left-[1364px] p-[16px] rounded-[16px] top-[24px]" data-name="Volume">
      <VolumeOff />
    </div>
  );
}

function ArrowLeft() {
  return (
    <div className="relative shrink-0 size-[20.588px]" data-name="arrow-left-01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5882 20.5882">
        <g id="arrow-left-01">
          <path d={svgPaths.p3877480} id="Vector" stroke="var(--stroke-0, #3A3A3A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.28676" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex items-center p-[8.235px] relative rounded-[8.235px] shrink-0">
      <ArrowLeft />
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[20.588px]" data-name="arrow-right-01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.5882 20.5882">
        <g id="arrow-right-01">
          <path d={svgPaths.p3babcca0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.28676" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#ea387b] content-stretch flex items-center p-[8.235px] relative rounded-[8.235px] shrink-0">
      <ArrowRight />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[8.235px] items-center relative shrink-0">
      <Frame1 />
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[8px] py-[12px] relative w-full">
          <p className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#3a3a3a] text-[16.471px]">Page 1 of 24</p>
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[24.706px] items-start relative shrink-0 w-[458.088px] whitespace-pre-wrap">
      <div className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[32.941px] relative shrink-0 text-[20.588px] text-black w-full">
        <p className="mb-0">Happy Birthday to our incredible COO, Oby!</p>
        <p>To our master at juggling budgets, performance, and everything in between, we’re so lucky to have you leading us. Wishing you a day filled with all your favorite things and plenty of well-deserved relaxation. Cheers boss!</p>
      </div>
      <p className="font-['Instrument_Serif:Italic',sans-serif] italic leading-[normal] relative shrink-0 text-[#e0115f] text-[32.941px] w-full">- Cyprian</p>
    </div>
  );
}

function Image() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-[1_0_0] flex-col gap-[186.324px] h-full items-center min-h-px min-w-px overflow-clip relative" data-name="Image">
      <Frame2 />
      <Frame4 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[0.1%_0.3%_4.19%_10.31%] items-center p-[8px]">
      <Image />
    </div>
  );
}

function Left() {
  return (
    <div className="absolute h-[876.24px] left-[0.56px] top-[0.87px] w-[64.08px]" data-name="Left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64.08 876.24">
        <g id="Left">
          <path d={svgPaths.p3dd66400} fill="var(--fill-0, #B00E4B)" id="Vector" />
          <path d={svgPaths.p2468dbe0} id="Vector_2" stroke="var(--stroke-0, #EA387B)" strokeMiterlimit="10" />
          <path d={svgPaths.p13a7be00} id="Vector_3" stroke="var(--stroke-0, #EA387B)" strokeMiterlimit="10" />
          <path d={svgPaths.p34d84480} id="Vector_4" stroke="var(--stroke-0, #EA387B)" strokeMiterlimit="10" />
          <path d={svgPaths.pa733300} id="Vector_5" stroke="var(--stroke-0, #EA387B)" strokeMiterlimit="10" />
          <path d={svgPaths.pf0550a0} id="Vector_6" stroke="var(--stroke-0, #EA387B)" strokeMiterlimit="10" />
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
          <path d={svgPaths.p1580f100} fill="var(--fill-0, #8C0B3B)" id="Vector" />
          <path d="M611.95 6.20996H52.0299" id="Vector_2" stroke="var(--stroke-0, #B00E4B)" strokeMiterlimit="10" />
          <path d="M601.28 12.3699H41.36" id="Vector_3" stroke="var(--stroke-0, #B00E4B)" strokeMiterlimit="10" />
          <path d="M590.61 18.53H30.6799" id="Vector_4" stroke="var(--stroke-0, #B00E4B)" strokeMiterlimit="10" />
          <path d="M579.96 24.6799H20.0299" id="Vector_5" stroke="var(--stroke-0, #B00E4B)" strokeMiterlimit="10" />
          <path d="M569.29 30.8401H9.35999" id="Vector_6" stroke="var(--stroke-0, #B00E4B)" strokeMiterlimit="10" />
        </g>
      </svg>
    </div>
  );
}

function MemoryCard() {
  return (
    <div className="h-[877.61px] overflow-clip relative w-[626.43px]" data-name="Memory Card">
      <Frame5 />
      <Left />
      <Bottom />
    </div>
  );
}

function Image1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[24px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgImage} />
    </div>
  );
}

function FloatingImage() {
  return (
    <div className="bg-white content-stretch flex h-[144.002px] items-center p-[8px] relative rounded-[32px] shadow-[0px_0px_40px_0px_rgba(0,0,0,0.1)] w-[150.233px]" data-name="Floating Image">
      <Image1 />
    </div>
  );
}

function Cake() {
  return (
    <div className="absolute contents left-[306px] top-[-44px]" data-name="Cake">
      <div className="absolute h-[154px] left-[306px] top-[-44px] w-[128px]" data-name="Layer 1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLayer11} />
      </div>
      <div className="absolute h-[140px] left-[312px] top-[-37px] w-[116px]" data-name="Layer 2 1">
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
    <div className="-translate-x-1/2 absolute bg-[#e0115f] content-stretch flex gap-[8px] items-center left-[calc(50%-10.5px)] pl-[24px] pr-[32px] py-[16px] rounded-[16px] top-[680px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#cc0f57] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_3px_0px_0px_#cc0f57]" />
      <Pen />
      <p className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-white">Write Oby a message</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="absolute h-[800px] left-0 overflow-clip top-0 w-[669px]" data-name="Left side">
      <div className="absolute flex h-[189.725px] items-center justify-center left-[53px] top-[83px] w-[193.175px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[-21.95deg]">
          <FloatingImage />
        </div>
      </div>
      <p className="absolute font-['Instrument_Serif:Italic',sans-serif] italic leading-[normal] left-[168px] text-[#3a3a3a] text-[64px] top-[536px]">Oby Ezedunka</p>
      <p className="absolute font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] left-[253px] text-[#3a3a3a] text-[20px] top-[622px]">COO, Phreetech</p>
      <Cake />
      <Button />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-[#f4f4f4] relative size-full" data-name="Home">
      <div className="absolute h-[800px] left-0 top-0 w-[1440px]" data-name="Site Bg 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSiteBg1} />
      </div>
      <Volume />
      <div className="absolute flex h-[973.056px] items-center justify-center left-[681px] top-[30px] w-[769.308px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "57" } as React.CSSProperties}>
        <div className="-rotate-10 flex-none">
          <MemoryCard />
        </div>
      </div>
      <div className="absolute h-[800px] left-0 top-0 w-[669px]" data-name="Hero Image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeroImage1} />
      </div>
      <LeftSide />
    </div>
  );
}