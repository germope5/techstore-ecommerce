"use client";

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
}

export default function HeroBanner({ title, subtitle, imageUrl }: HeroBannerProps) {
  return (
    <div
      className="relative w-full h-80 md:h-96 lg:h-[450px] bg-cover bg-center rounded-xl overflow-hidden mb-12"
      style={{ backgroundImage: `url('${imageUrl}')` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
