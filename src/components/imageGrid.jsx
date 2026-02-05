export default function ImageGrid({ images }) {
  return (
    <div className="columns-2 md:columns-4 gap-6 space-y-6">
      {images.map((img) => (
        <div
          key={img.id}
          className="relative overflow-hidden rounded-2xl break-inside-avoid"
        >
          <img
            src={img.urls.regular}
            alt={img.alt_description || ""}
            className="
              w-full
              object-cover
              aspect-[4/3]
              hover:scale-105
              transition-transform
              duration-500
            "
          />
        </div>
      ))}
    </div>
  );
}
