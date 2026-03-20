import Image from "next/image";

interface CustomImageProps {
  img: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  className?: string;
}

export default function CustomImage({ img, className = "" }: CustomImageProps) {
  const { src, alt, width, height } = img;
  return (
    <Image className={className} src={src} alt={alt} width={width} height={height} />
  );
}
