import Image from "next/image";

// Official icon: https://github.com/microsoft/PowerBI-Icons/blob/main/SVG/Power-BI.svg
export function PowerBiOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/power-bi.svg"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
