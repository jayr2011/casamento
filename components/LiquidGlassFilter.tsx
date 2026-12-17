function buildRefractMapDataUri(gradientId: string) {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">',
    "<defs>",
    `<linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">`,
    '<stop offset="0%" stop-color="#80e680"/>',
    '<stop offset="20%" stop-color="#808080"/>',
    '<stop offset="80%" stop-color="#808080"/>',
    '<stop offset="100%" stop-color="#801a80"/>',
    "</linearGradient>",
    "</defs>",
    `<rect width="100" height="100" fill="url(#${gradientId})"/>`,
    "</svg>",
  ].join("");

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function LiquidGlassFilter({
  id = "liquid-glass-refract",
}: {
  readonly id?: string;
}) {
  const refractMapDataUri = buildRefractMapDataUri(`${id}-gradient`);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter
          id={id}
          colorInterpolationFilters="sRGB"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
        >
          <feImage
            result="refract-map"
            preserveAspectRatio="none"
            href={refractMapDataUri}
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="refract-map"
            scale={8}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
