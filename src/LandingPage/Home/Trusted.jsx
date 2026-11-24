export default function TrustBadge() {
  return (
    <div className="w-full flex justify-center py-8 md:py-10">
      <div className="w-full max-w-5xl">
        {/* Not the LCP element: lazy + low priority so the hero image gets the bandwidth first */}
        <img
          src="/trusted.webp"
          alt="Trusted badge"
          className="w-full h-20 md:h-28 object-contain"
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          width="1024"
          height="112"
        />
      </div>
    </div>
  );
}
