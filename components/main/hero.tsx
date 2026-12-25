import { HeroContent } from "@/components/sub/hero-content";
import { assetPath } from "@/lib/asset-path";
export const Hero = () => {
  return (
    <div className="hero-scene relative isolate min-h-[760px] w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="red-tinted-video pointer-events-none absolute inset-0 z-0 h-full w-full rotate-180 object-cover opacity-50"
      >
        <source
  src={assetPath("/videos/blackhole.webm")}
  type="video/webm"
/>
      </video>
      <div className="hero-anime-overlay pointer-events-none absolute inset-0 z-[1]" />
      <div className="manga-speedlines pointer-events-none absolute inset-0 z-[2]" />
      <HeroContent />
    </div>
  );
};
