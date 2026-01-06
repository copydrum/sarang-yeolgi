export default function cloudinaryLoader({
    src,
    width,
    quality,
}: {
    src: string;
    width: number;
    quality?: number;
}) {
    const params = ["f_auto", "c_limit", `w_${width}`, `q_${quality || "auto"}`];

    // If src is an external URL (e.g. Unsplash placeholder), return it as is
    if (src.startsWith("http") || src.startsWith("https")) {
        return src;
    }

    // Remove leading slash if present
    const normalizeSrc = src.startsWith("/") ? src.slice(1) : src;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "sarang-yeolgi";
    return `https://res.cloudinary.com/${cloudName}/image/upload/${params.join(",")}/${normalizeSrc}`;
}
