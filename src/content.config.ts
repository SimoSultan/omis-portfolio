import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const privacy = defineCollection({
  loader: glob({ base: "./src/content/privacy", pattern: "**/*.md" }),
});

const deleteAccount = defineCollection({
  loader: glob({ base: "./src/content/delete-account", pattern: "**/*.md" }),
});

export const collections = { privacy, deleteAccount };
