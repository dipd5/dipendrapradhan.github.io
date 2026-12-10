import { basename } from "node:path";
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import metadata from "../content/visuals.json";

type ImageModule = { default: ImageMetadata };

type VisualMeta = {
  file: string;
  title?: string;
  caption?: string;
  alt?: string;
  date?: string;
  series?: string;
  place?: string;
  featured?: boolean;
};

export type Visual = {
  id: string;
  slug: string;
  file: string;
  title: string;
  caption: string;
  alt: string;
  date?: Date;
  series?: string;
  place?: string;
  featured: boolean;
  image: ImageMetadata;
};

/** Serializable shape handed to React islands. */
export type VisualCard = {
  slug: string;
  title: string;
  caption: string;
  alt: string;
  date?: string;
  year?: number;
  series?: string;
  place?: string;
  width: number;
  height: number;
  src: string;
  srcSet: string;
  full: string;
  index: number;
};

const imageModules = import.meta.glob<ImageModule>("../../images/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG}", {
  eager: true
});

const metaByFile = new Map((metadata as VisualMeta[]).map((entry) => [entry.file.toLowerCase(), entry]));

function titleFromFilename(file: string) {
  const name = file.replace(/\.[^.]+$/, "");
  return (
    name
      .replace(/^\d{4}[-_.]\d{2}[-_.]\d{2}[-_\s.]*/, "")
      .replace(/^(img|dsc|pxl|nrzie)[-_]?\d+$/i, "")
      .replace(/[-_.]+/g, " ")
      .trim()
      .replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Untitled"
  );
}

function dateFromFilename(file: string) {
  const dated = file.match(/(\d{4})[-_.](\d{2})[-_.](\d{2})/);
  return dated ? `${dated[1]}-${dated[2]}-${dated[3]}` : undefined;
}

export function getVisuals(): Visual[] {
  return Object.entries(imageModules)
    .map(([path, mod]) => {
      const file = basename(path);
      const meta = metaByFile.get(file.toLowerCase()) ?? ({ file } as VisualMeta);
      const slug = file.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const title = meta.title ?? titleFromFilename(file);
      const dateString = meta.date ?? dateFromFilename(file);

      return {
        id: `visual-${slug}`,
        slug,
        file,
        title,
        caption: meta.caption ?? "",
        alt: meta.alt ?? title,
        date: dateString ? new Date(`${dateString}T00:00:00`) : undefined,
        series: meta.series,
        place: meta.place,
        featured: Boolean(meta.featured),
        image: mod.default
      };
    })
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

export async function toVisualCards(visuals: Visual[], widths = [480, 800, 1200]): Promise<VisualCard[]> {
  return Promise.all(
    visuals.map(async (visual, index) => {
      const [responsive, full] = await Promise.all([
        getImage({ src: visual.image, widths, format: "webp", quality: 78 }),
        getImage({ src: visual.image, width: 2000, format: "webp", quality: 84 })
      ]);

      return {
        slug: visual.slug,
        title: visual.title,
        caption: visual.caption,
        alt: visual.alt,
        date: visual.date?.toISOString(),
        year: visual.date?.getFullYear(),
        series: visual.series,
        place: visual.place,
        width: visual.image.width,
        height: visual.image.height,
        src: responsive.src,
        srcSet: responsive.srcSet.attribute,
        full: full.src,
        index
      };
    })
  );
}
