import { getCollection, type CollectionEntry } from "astro:content";
import { getReadingTime } from "@lib/readingTime";
import { withBase } from "@lib/path";

export type StoryEntry = CollectionEntry<"stories">;

export type StoryCard = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  year: number;
  readingTime: string;
  lang: "en" | "ne";
  cover?: string;
  tags: string[];
  featured: boolean;
};

const devanagari = /[ऀ-ॿ]/;

export function storyLang(story: StoryEntry): "en" | "ne" {
  return story.data.lang ?? (devanagari.test(story.data.title) ? "ne" : "en");
}

/** Cover = frontmatter `cover`, otherwise the first image used in the story body. */
export function storyCover(story: StoryEntry) {
  if (story.data.cover) return withBase(story.data.cover);
  const match = (story.body ?? "").match(/!\[[^\]]*\]\(([^)\s]+)/);
  return match ? withBase(match[1]) : undefined;
}

export async function getStories() {
  const stories = await getCollection("stories", ({ data }) => !data.draft);
  return stories.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function toStoryCard(story: StoryEntry): StoryCard {
  return {
    slug: story.id,
    href: withBase(`/stories/${story.id}/`),
    title: story.data.title,
    description: story.data.description ?? "",
    date: story.data.pubDate.toISOString(),
    year: story.data.pubDate.getFullYear(),
    readingTime: getReadingTime(story.body ?? ""),
    lang: storyLang(story),
    cover: storyCover(story),
    tags: story.data.tags,
    featured: story.data.featured
  };
}
