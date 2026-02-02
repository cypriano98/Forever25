import svgPaths from "./svg-9y0looejdp";

function MultiplicationSign() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="multiplication-sign">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="multiplication-sign">
          <path d={svgPaths.p4520b80} id="Vector" stroke="var(--stroke-0, #001D3D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <button className="bg-[#f8f8f8] content-stretch cursor-pointer flex items-center p-[8px] relative rounded-[16px] shrink-0">
      <MultiplicationSign />
    </button>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Instrument_Serif:Italic',sans-serif] italic leading-[40px] relative shrink-0 text-[#001d3d] text-[32px]">Hollup...One min Please</p>
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full">
      <Frame5 />
      <p className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#707070] text-[16px] w-full whitespace-pre-wrap">We’d appreciate it if you could share a favorite memory of Oby or something you admire about her. If not, feel free to simply leave her a kind birthday wish.</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame4 />
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="arrow-right-02">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="arrow-right-02">
          <path d="M15.4167 10H4.16667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p38cd6a00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <button className="bg-[#e0115f] cursor-pointer relative rounded-[16px] shadow-[0px_3px_0px_0px_#cc0f57] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center pl-[24px] pr-[32px] py-[12px] relative w-full">
          <p className="font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-left text-white">{`Add My Message `}</p>
          <ArrowRight />
        </div>
      </div>
    </button>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-full">
      <Frame2 />
      <Frame />
    </div>
  );
}

export default function NewPageModal() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[24px] relative rounded-[40px] size-full" data-name="New Page Modal">
      <Frame1 />
    </div>
  );
}