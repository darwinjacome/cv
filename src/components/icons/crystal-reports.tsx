import Image from "next/image";

// Product icon source: https://filehippo.com/download_sap-crystal-reports/
export function CrystalReportsOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/crystal-reports.jpg"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
