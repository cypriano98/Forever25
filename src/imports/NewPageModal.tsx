import svgPaths from "./svg-ii4frspabb";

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

function Frame6() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Instrument_Serif:Italic',sans-serif] italic leading-[40px] relative shrink-0 text-[#001d3d] text-[32px]">Write a Message</p>
      <Frame3 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full">
      <Frame6 />
      <p className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#808080] text-[16px] w-full whitespace-pre-wrap">Remember a beautiful memory with Oby or just have sweet words for her, let her know below.</p>
    </div>
  );
}

function Labels() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Labels">
      <p className="font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#001d3d] text-[16px]">Your Message</p>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f8f8f8] h-[120px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col font-['General_Sans_Variable:Regular',sans-serif] font-normal items-start justify-between px-[16px] py-[11px] relative size-full text-[#bababa] whitespace-pre-wrap">
          <p className="leading-[24px] min-w-full relative shrink-0 text-[16px] w-[min-content]">Oby is the best....</p>
          <p className="leading-[16px] min-w-full relative shrink-0 text-[12px] w-[min-content]">0/150</p>
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_4px_0px_rgba(236,239,244,0.3)]" />
      <div aria-hidden="true" className="absolute border-[#f4f4f4] border-[0.75px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Formfield() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full" data-name="Formfield">
      <Labels />
      <Input />
    </div>
  );
}

function Labels1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Labels">
      <p className="font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#001d3d] text-[16px]">Name</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#f8f8f8] h-[44px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between px-[16px] py-[11px] relative size-full">
          <p className="flex-[1_0_0] font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[24px] min-h-px min-w-px relative text-[#bababa] text-[16px] whitespace-pre-wrap">John Doe</p>
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_4px_0px_rgba(236,239,244,0.3)]" />
      <div aria-hidden="true" className="absolute border-[#f4f4f4] border-[0.75px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Formfield1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full" data-name="Formfield">
      <Labels1 />
      <Input1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Formfield />
      <Formfield1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame5 />
      <Frame4 />
    </div>
  );
}

function Frame() {
  return (
    <button className="bg-[#e0115f] cursor-pointer relative rounded-[16px] shadow-[0px_3px_0px_0px_#cc0f57] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] pr-[32px] py-[12px] relative w-full">
          <p className="font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-left text-white">{`Add Message `}</p>
        </div>
      </div>
    </button>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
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