"use client"

import type { ImageLoaderProps } from "next/image"

const CLOUDINARY_UPLOAD = "https://res.cloudinary.com/dm-assets/image/upload/"

// Lets Cloudinary resize and pick the best format (WebP/AVIF) per device,
// instead of Next re-optimizing an already-hosted image.
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps) {
    if (!src.startsWith(CLOUDINARY_UPLOAD)) {
        // Non-Cloudinary source: serve as-is.
        return `${src}?w=${width}`
    }
    const transforms = `f_auto,q_${quality ?? "auto"},c_limit,w_${width}`
    return CLOUDINARY_UPLOAD + transforms + "/" + src.slice(CLOUDINARY_UPLOAD.length)
}
