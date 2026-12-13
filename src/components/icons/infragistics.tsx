import Image from "next/image";

// Official mark: https://www.infragistics.com/assets/favicon/favicon.ico
export function InfragisticsOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/infragistics.png"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
