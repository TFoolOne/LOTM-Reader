import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";
import type { readerState } from "$lib/reader.svelte.ts";

export const prerender = false;

export const load: PageLoad = async ({ params, fetch }) => {
  const book = encodeURIComponent(params.book);
  const tl = encodeURIComponent(params.tl);
  const slug = encodeURIComponent(params.slug);
  const res = await fetch(`/chapters/${book}/${tl}/${slug}.json`);
  if (!res.ok) {
    throw error(404, "Capítulo no encontrado");
  }
  return (await res.json()) as {
    meta: typeof readerState.ch_meta;
    html: string;
  };
};
