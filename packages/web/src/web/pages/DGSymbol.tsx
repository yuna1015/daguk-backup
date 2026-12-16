// 다국텍스타일 공식 심볼 (라인형): DG + 물결선 3줄. 글자는 Montserrat Bold를 도형으로 변환한 것.
// viewBox는 심볼 가장자리에 딱 맞춘 값이라 width만 주면 비율이 유지된다.

export const DG_LETTERS = "M14.74 50V24.8H26.19Q30.29 24.8 33.43 26.37Q36.56 27.93 38.32 30.74Q40.09 33.55 40.09 37.4Q40.09 41.22 38.32 44.04Q36.56 46.87 33.43 48.43Q30.29 50 26.19 50ZM20.57 45.21H25.9Q28.42 45.21 30.28 44.26Q32.13 43.3 33.16 41.54Q34.18 39.78 34.18 37.4Q34.18 34.99 33.16 33.24Q32.13 31.5 30.28 30.54Q28.42 29.59 25.9 29.59H20.57ZM55.65 50.43Q52.66 50.43 50.16 49.48Q47.65 48.52 45.8 46.76Q43.95 45 42.92 42.62Q41.89 40.24 41.89 37.4Q41.89 34.56 42.92 32.18Q43.95 29.8 45.82 28.04Q47.69 26.28 50.21 25.32Q52.73 24.37 55.75 24.37Q59.1 24.37 61.78 25.48Q64.47 26.6 66.3 28.72L62.56 32.18Q61.19 30.74 59.57 30.04Q57.95 29.34 56.04 29.34Q54.21 29.34 52.69 29.91Q51.18 30.49 50.08 31.57Q48.99 32.65 48.39 34.12Q47.8 35.6 47.8 37.4Q47.8 39.16 48.39 40.64Q48.99 42.12 50.08 43.21Q51.18 44.31 52.68 44.89Q54.17 45.46 55.97 45.46Q57.7 45.46 59.35 44.89Q59.93 44.71 60.51 44.42V37H65.83V47.23Q63.78 48.78 61.06 49.6Q58.35 50.43 55.65 50.43Z";
export const DG_LINES = "M12 60.0Q40 58.3 68 60.0Q40 61.7 12 60.0ZM19 65.2Q40 63.7 61 65.2Q40 66.7 19 65.2ZM27 70.4Q40 69.1 53 70.4Q40 71.7 27 70.4Z";
export const DG_VIEWBOX = "10 22 60 52";

export function DGSymbol({
  color = "currentColor",
  width = 40,
  className,
  title,
}: { color?: string; width?: number | string; className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox={DG_VIEWBOX}
      width={width}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ display: "block", height: "auto" }}
    >
      <path d={DG_LETTERS} fill={color} />
      <path d={DG_LINES} fill={color} />
    </svg>
  );
}
