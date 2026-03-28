import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SeoulCurated",
    short_name: "SeoulCurated",
    description: "Soft, simple skincare inventory",
    start_url: "/",
    display: "standalone",
    background_color: "#fffdfb",
    theme_color: "#f08a5d",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}