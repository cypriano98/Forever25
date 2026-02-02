import svgPaths from "./svg-fhaug2kinf";
import imgObyAi2 from "figma:asset/e9b4ba483a1375b0d4844acbb494ac51ce2074c9.png";
import imgOby22 from "figma:asset/f6761719ddfb1259a277b44e7a2ae96ab2b36f29.png";
import imgImage from "figma:asset/caf7790b77b3605479198f9057773233d7067e24.png";
import imgLayer11 from "figma:asset/859a15c4f66384b7357b0160e3a544c11dd99b93.png";
import imgLayer21 from "figma:asset/adf2df31edb93441f35cf91f733ab1e55d3eeccf.png";
import imgMobileBg1 from "figma:asset/d589fca4da54de033f20dea24f9e3327b366aa50.png";
import { imgObyAi1, imgOby21 } from "./svg-ufaic";

function MaskGroup() {
  return (
    <div className="absolute contents h-[369.609px] left-[239.55px] top-[176.99px] w-[256.268px]" data-name="Mask group">
      <div className="absolute flex h-[432.678px] items-center justify-center left-[215.74px] top-[206.03px] w-[247.397px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "2266.5" } as React.CSSProperties}>
        <div className="flex-none rotate-[3.97deg]">
          <div className="h-[418.538px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-7.548px_-60.411px] mask-size-[318.991px_432.332px] relative w-[218.979px]" data-name="Oby AI 1" style={{ maskImage: `url('${imgObyAi1}')` }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgObyAi2} />
          </div>
        </div>
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute contents left-[60.71px] top-[73.53px]" data-name="Mask group">
      <div className="absolute h-[1098.419px] left-[-147.06px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[122.265px_-171.855px] mask-size-[624.15px_650.655px] top-[159.88px] w-[744.879px]" data-name="Oby2 1" style={{ maskImage: `url('${imgOby21}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgOby22} />
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="-translate-x-1/2 absolute h-[684px] left-[calc(50%+0.5px)] overflow-clip top-[116px] w-[571.995px]" data-name="Image">
      <MaskGroup />
      <MaskGroup1 />
      <div className="absolute bg-[#ecfdfd] blur-[85.5px] h-[252.225px] left-[55.58px] rounded-[182.97px] top-[383.04px] w-[440.325px]" />
    </div>
  );
}

function Image1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[16.666px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16.666px] size-full" src={imgImage} />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white content-stretch flex h-[100px] items-center p-[5.555px] relative rounded-[22.222px] shadow-[0px_0px_27.777px_0px_rgba(0,0,0,0.1)] w-[104.327px]">
      <Image1 />
    </div>
  );
}

function Cake() {
  return (
    <div className="absolute contents left-[271.13px] top-[-40px]" data-name="Cake">
      <div className="absolute h-[120px] left-[271.13px] top-[-40px] w-[99.74px]" data-name="Layer 1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLayer11} />
      </div>
      <div className="absolute h-[109.091px] left-[275.81px] top-[-34.55px] w-[90.39px]" data-name="Layer 2 1">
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
    <div className="-translate-x-1/2 absolute bg-[#e0115f] content-stretch flex gap-[8px] items-center justify-center left-1/2 pl-[24px] pr-[32px] py-[16px] rounded-[16px] top-[706px] w-[311px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#cc0f57] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_3px_0px_0px_#cc0f57]" />
      <Pen />
      <p className="font-['General_Sans_Variable:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-white">Write Oby a message</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="-translate-x-1/2 absolute h-[800px] left-1/2 overflow-clip top-0 w-[669px]" data-name="Left side">
      <div className="absolute flex h-[131.751px] items-center justify-center left-[100px] top-[96px] w-[134.147px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1001.5" } as React.CSSProperties}>
        <div className="flex-none rotate-[-21.95deg]">
          <Frame />
        </div>
      </div>
      <p className="absolute font-['Instrument_Serif:Italic',sans-serif] italic leading-[normal] left-[calc(50%-129.5px)] text-[#3a3a3a] text-[48px] top-[596px]">Oby Ezedunka</p>
      <p className="absolute font-['General_Sans_Variable:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%-75.5px)] text-[#3a3a3a] text-[18px] top-[658px]">COO, Phreetech</p>
      <Cake />
      <Button />
      <div className="-translate-y-1/2 absolute h-[96px] left-[371px] top-[calc(50%-220px)] w-[155.764px]" data-name="Happy  Birthday">
        <div className="absolute inset-[-8.85%_-5.46%_-8.86%_-5.46%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 172.771 113.005">
            <g id="Happy â¨Birthday">
              <mask fill="black" height="114" id="path-1-outside-1_109_154" maskUnits="userSpaceOnUse" width="174" x="-0.496521" y="-0.499455">
                <rect fill="white" height="114" width="174" x="-0.496521" y="-0.499455" />
                <path d={svgPaths.p3729d200} />
              </mask>
              <path d={svgPaths.p3729d200} mask="url(#path-1-outside-1_109_154)" stroke="var(--stroke-0, white)" strokeWidth="17.0077" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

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
    <div className="absolute bg-white content-stretch flex items-center left-[299px] p-[16px] rounded-[16px] top-[24px]" data-name="Volume">
      <VolumeOff />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <div className="absolute h-[800px] left-0 top-0 w-[375px]" data-name="Mobile Bg 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMobileBg1} />
      </div>
      <Image />
      <LeftSide />
      <Volume />
    </div>
  );
}