import Image from "next/image";

// Official mark: https://www.devexpress.com/Content/Core/favicon-apple.png
export function DevExpressOriginal({ size = 22 }: { size?: number | string }) {
  return (
    <Image
      src="/devexpress.png"
      alt=""
      width={22}
      height={22}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
