<script lang="ts">
  import css from "../../../../reader.css?url";
  import { readerState } from "$lib/reader.svelte.ts";

  let { data } = $props();

  $effect(() => {
    readerState.ch_meta = data.meta;
  });
</script>

<svelte:head>
  <link rel="stylesheet" href={css} />
</svelte:head>

{@html data.html}
