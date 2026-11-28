import Image from "next/image";

// Official package icon: https://api.nuget.org/v3-flatcontainer/syncfusion.licensing/35.2.13/icon
export function SyncfusionOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/syncfusion.png"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
