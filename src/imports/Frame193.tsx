import svgPaths from "./svg-9vk2ycxzdl";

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

export default function Frame5() {
  return (
    <div className="bg-white content-stretch flex items-center p-[8px] relative size-full">
      <Image />
    </div>
  );
}