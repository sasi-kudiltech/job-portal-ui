import { cloneElement, useId } from "react";

const ALIGN_CLASSES = {
  start: { box: "left-0", arrow: "left-4" },
  center: { box: "left-1/2 -translate-x-1/2", arrow: "left-1/2 -translate-x-1/2" },
  end: { box: "right-0", arrow: "right-4" },
};

export const Tooltip = ({ content, align = "center", children }) => {
  const tooltipId = useId();
  const alignClasses = ALIGN_CLASSES[align] ?? ALIGN_CLASSES.center;

  return (
    <span className="group/tooltip relative inline-block">
      {cloneElement(children, { "aria-describedby": tooltipId })}
      <span
        id={tooltipId}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full z-30 mb-3 w-56 rounded-lg bg-gray-900 px-3 py-2 text-left text-xs leading-relaxed text-gray-100 opacity-0 shadow-lg ring-1 ring-gray-700 transition-opacity duration-200 group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100 sm:w-64 ${alignClasses.box}`}
      >
        {content}
        <span
          className={`absolute top-full border-4 border-transparent border-t-gray-900 ${alignClasses.arrow}`}
        ></span>
      </span>
    </span>
  );
};
