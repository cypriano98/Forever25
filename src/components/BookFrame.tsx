import React from "react";
import { svgPaths } from "../utils/svgPaths";
import navSvgPaths from "../imports/svg-hcyafc7xwg";

function Left() {
  return (
    <div className="absolute h-full left-[0.56px] top-[0.87px] w-[10.2%] pointer-events-none z-20">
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
    <div className="absolute h-[4.1%] left-[0.3%] bottom-0 w-[99.4%] pointer-events-none z-10">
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

function HomeIcon() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={navSvgPaths.p3027f600} stroke="#3A3A3A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M14.1667 14.5833V11.25" stroke="#3A3A3A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function ArrowLeft() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={navSvgPaths.p19e69900} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={navSvgPaths.p370a580} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

export function NavigationHeader({ 
  pageIndex, 
  totalPages, 
  onNext, 
  onPrev,
  onHome
}: { 
  pageIndex: number; 
  totalPages: number; 
  onNext?: () => void; 
  onPrev?: () => void;
  onHome?: () => void;
}) {
  return (
    <div className="w-full flex items-center justify-between px-[16px] py-[14px] bg-white border-b border-gray-100/50">
       {/* Left side - Home button and page counter */}
       <div className="flex gap-[8px] items-center">
         {/* Home Button */}
         <button 
           onClick={(e) => { e.stopPropagation(); onHome?.(); }}
           className="size-[36px] bg-[#f4f4f4] rounded-[8px] flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer"
         >
           <HomeIcon />
         </button>
         
         <p className="font-sans text-[#3a3a3a] text-[14px] whitespace-nowrap">
           Page {pageIndex + 1} of {totalPages}
         </p>
       </div>

       {/* Right side - Navigation buttons */}
       <div className="flex gap-[8px]">
         {/* Prev Button */}
         <button 
           onClick={(e) => { e.stopPropagation(); onPrev?.(); }}
           className="size-[36px] bg-[#ea387b] rounded-[8px] flex items-center justify-center hover:bg-[#d02060] transition-colors cursor-pointer"
         >
           <ArrowLeft />
         </button>

         {/* Next Button */}
         <button 
           onClick={(e) => { e.stopPropagation(); onNext?.(); }}
           className="size-[36px] bg-[#ea387b] rounded-[8px] flex items-center justify-center hover:bg-[#d02060] transition-colors cursor-pointer"
         >
           <ArrowRight />
         </button>
       </div>
    </div>
  );
}

export interface BookFrameProps {
  children: React.ReactNode;
  className?: string;
  pageIndex?: number;
  totalPages?: number;
  onNext?: () => void;
  onPrev?: () => void;
  onHome?: () => void;
  showNavigation?: boolean;
}

export function BookFrame({ 
  children, 
  className = "", 
  pageIndex = 0, 
  totalPages = 0, 
  onNext, 
  onPrev,
  onHome,
  showNavigation = true
}: BookFrameProps) {
  return (
    <div className={`relative w-full aspect-[626/877] ${className}`}>
        {/* Content Frame - positioned based on Figma inset-[0.1%_0.3%_4.19%_10.31%] */}
      <div className="absolute bg-white inset-[0.1%_0.3%_4.19%_10.31%] flex items-center z-0">
        <div className="flex-[1_0_0] h-full w-full relative bg-[#f4f4f4] flex flex-col overflow-hidden">
            {children}
        </div>
      </div>
      <Left />
      <Bottom />
    </div>
  );
}