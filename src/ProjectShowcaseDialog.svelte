<script lang="ts">
  import { onMount, tick } from 'svelte';
  import ModelViewer from './lib/ModelViewer.svelte';
  import RobodogViewer from './lib/RobodogViewer.svelte';
  import KiCanvasViewer from './lib/KiCanvasViewer.svelte';
  import { focusTrap } from './lib/focusTrap';
  import { previewSrcset } from './data/pages';
  import type { ShowcaseMedia } from './showcaseMedia';

  type ProjectView = {
    title: string;
    eyebrow: string;
    status: string;
    summary: string;
    note: string;
    tags: string[];
    href?: string;
    links?: { label: string; href: string }[];
    credit?: { label: string; href: string; prefix?: string };
    mediaOrder?: 'priority' | 'provided';
    journeyEyebrow?: string;
    journeyTitle?: string;
    journey?: { label: string; title: string; description: string }[];
  };

  let {
    project,
    media,
    onclose
  }: { project: ProjectView; media: ShowcaseMedia[]; onclose: () => void } =
    $props();
  let dialogElement: HTMLDivElement;
  let closeButton = $state<HTMLButtonElement>();
  let zoomCloseButton = $state<HTMLButtonElement>();
  let previousFocus: HTMLElement | null = null;
  let zoomOrigin: HTMLElement | null = null;
  let zoomedImage = $state<{ src: string; alt: string; caption?: string; label?: string } | null>(null);

  const mediaPriority = (item: ShowcaseMedia) => {
    if (item.type === 'model' || item.type === 'robot-model' || item.type === 'board') return 0;
    if (item.type === 'image') return 1;
    return 2;
  };

  const orderedMedia = $derived(
    media
      .filter(
        (item, index, items) =>
          items.findIndex((candidate) => candidate.type === item.type && candidate.src === item.src) === index
      )
      .map((item, index) => ({ item, index }))
      .sort((a, b) =>
        project.mediaOrder === 'provided'
          ? a.index - b.index
          : mediaPriority(a.item) - mediaPriority(b.item) || a.index - b.index
      )
      .map(({ item }) => item)
  );

  onMount(() => {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  });

  function closeZoom() {
    zoomedImage = null;
    requestAnimationFrame(() => zoomOrigin?.focus());
  }

  async function openZoom(
    image: { src: string; alt: string; caption?: string; label?: string },
    origin: HTMLButtonElement
  ) {
    zoomOrigin = origin;
    zoomedImage = image;
    await tick();
    zoomCloseButton?.focus();
  }

  function requestClose() {
    onclose();
    requestAnimationFrame(() => previousFocus?.focus());
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    if (zoomedImage) closeZoom();
    else requestClose();
  }

  function optimizedVideoSource(source: string) {
    const match = source.match(/^\/(projects|labeled-media)\/(.+\.mp4)$/i);
    return match ? `/video-media/${match[1]}/${match[2]}` : source;
  }

  function generatedVideoPoster(source: string) {
    const match = source.match(/^\/(projects|labeled-media)\/(.+)\.mp4$/i);
    return match ? `/video-media/${match[1]}/${match[2]}.webp` : undefined;
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div
  class="dialog-backdrop"
  role="presentation"
  onclick={(event) => event.target === event.currentTarget && requestClose()}
>
  <div
    class="showcase-dialog"
    role="dialog"
    aria-modal="true"
    aria-labelledby="showcase-title"
    tabindex="-1"
    aria-hidden={zoomedImage ? 'true' : undefined}
    bind:this={dialogElement}
    use:focusTrap
  >
    <header>
      <div>
        <span>{project.status}</span>
        <p>{project.eyebrow}</p>
        {#if orderedMedia.length}
          <small>{orderedMedia.length} {orderedMedia.length === 1 ? 'media item' : 'media items'}</small>
        {:else}
          <small>Project note</small>
        {/if}
      </div>
      <button
        type="button"
        onclick={requestClose}
        bind:this={closeButton}
        aria-label="Close project showcase">Close ×</button
      >
    </header>
    <div class="showcase-intro">
      <h2 id="showcase-title">{project.title}</h2>
      <div>
        <p>{project.summary}</p>
        <p>{project.note}</p>
        {#if project.credit}
          <p class="project-credit">
            {project.credit.prefix || 'Model credit:'}
            <a href={project.credit.href} target="_blank" rel="noreferrer">{project.credit.label} ↗</a>
          </p>
        {/if}
        {#if project.links || project.href}
          <p class="project-source-links" aria-label="Project source links">
            {#if project.links}
              {#each project.links as link (link.href)}<a href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>{/each}
            {:else if project.href}<a href={project.href} target="_blank" rel="noreferrer">Source and files ↗</a>{/if}
          </p>
        {/if}
      </div>
      <ul aria-label="Technologies">
        {#each project.tags as tag (tag)}<li>{tag}</li>{/each}
      </ul>
    </div>
    {#if project.journey}
      <section class="continuity" aria-labelledby="continuity-title">
        <div class="continuity-heading">
          <span>{project.journeyEyebrow || 'Build history'}</span>
          <h3 id="continuity-title">{project.journeyTitle || 'How it evolved'}</h3>
        </div>
        <div class="continuity-track">
          {#each project.journey as chapter (chapter.title)}
            <article>
              <span>{chapter.label}</span>
              <h4>{chapter.title}</h4>
              <p>{chapter.description}</p>
            </article>
          {/each}
        </div>
      </section>
    {/if}
    <div class="showcase-media">
      {#each orderedMedia as item, index (`${item.type}-${item.src}`)}
        <article
          class:wide={item.type === 'video' ||
            item.type === 'model' ||
            item.type === 'robot-model' ||
            item.type === 'board' ||
            (item.type === 'image' && item.wide)}
          >
          {#if item.type === 'image'}
            <button
              class="image-zoom-trigger"
              type="button"
              onclick={(event) =>
                openZoom(
                  { src: item.src, alt: item.alt, caption: item.caption, label: item.label },
                  event.currentTarget
                )}
              aria-label={`View ${item.alt} full size`}
            >
              <img
                src={item.src}
                srcset={previewSrcset(item.src)}
                sizes="(max-width: 650px) 100vw, min(45vw, 560px)"
                alt={item.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <span class="zoom-hint" aria-hidden="true">Expand image ↗</span>
              {#if item.label}<strong class="ai-watermark">{item.label}</strong>{/if}
            </button>
          {:else if item.type === 'video'}
            <video
              controls
              preload="metadata"
              poster={item.poster || generatedVideoPoster(item.src)}
              class:cropped={item.crop}
              style:object-position={item.position || '50% 50%'}
              ><source src={optimizedVideoSource(item.src)} type="video/mp4" /></video
            >
          {:else if item.type === 'youtube'}
            <iframe
              src={item.src}
              title={item.title}
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          {:else if item.type === 'model'}
            <ModelViewer
              src={item.src}
              poster={item.poster}
              alt={item.alt}
              caption={item.caption}
            />
          {:else if item.type === 'robot-model'}
            <RobodogViewer
              src={item.src}
              poster={item.poster}
              alt={item.alt}
              caption={item.caption}
            />
          {:else}
            <KiCanvasViewer
              src={item.src}
              poster={item.poster}
              title={item.title}
            />
          {/if}
          {#if item.type === 'image' || item.type === 'video' || item.type === 'youtube'}<p>
              {item.caption}
            </p>{/if}
        </article>
      {/each}
    </div>
  </div>
</div>

{#if zoomedImage}
  <div
    class="image-lightbox"
    role="presentation"
    onclick={(event) => event.target === event.currentTarget && closeZoom()}
  >
    <div
      class="image-lightbox-panel"
      role="dialog"
      aria-modal="true"
      aria-label={`Expanded image: ${zoomedImage.alt}`}
      use:focusTrap
    >
      <header>
        <span>Full frame</span>
        <button type="button" onclick={closeZoom} bind:this={zoomCloseButton} aria-label="Close expanded image">Close ×</button>
      </header>
      <div class="lightbox-image">
        <img src={zoomedImage.src} alt={zoomedImage.alt} />
        {#if zoomedImage.label}<strong class="ai-watermark">{zoomedImage.label}</strong>{/if}
      </div>
      {#if zoomedImage.caption}<p>{zoomedImage.caption}</p>{/if}
    </div>
  </div>
{/if}

<style>
  .dialog-backdrop {
    position: fixed;
    z-index: 100;
    inset: 0;
    padding: 0 24px;
    overflow: auto;
    background: rgba(10, 18, 35, 0.78);
    backdrop-filter: blur(9px);
  }
  .showcase-dialog {
    position: relative;
    width: min(1120px, 100%);
    margin: calc(2vh + 24px) auto;
    padding: 24px;
    color: var(--ink);
    background: var(--paper-bright);
    box-shadow: 18px 18px 0 var(--acid);
    animation: unfold-sheet 280ms cubic-bezier(0.22, 0.75, 0.22, 1) both;
  }
  .showcase-dialog::after {
    position: absolute;
    top: 0;
    right: 0;
    width: 46px;
    height: 46px;
    background: linear-gradient(135deg, #d4dce3 0 48%, #aebbc7 49% 52%, var(--paper) 53%);
    clip-path: polygon(100% 0, 0 0, 100% 100%);
    filter: drop-shadow(-3px 4px 2px rgba(21, 27, 42, 0.16));
    content: '';
    pointer-events: none;
  }
  @keyframes unfold-sheet {
    from {
      opacity: 0;
      transform: perspective(1200px) rotateX(-2deg) translateY(18px) scale(0.985);
      transform-origin: 50% 0;
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    border-bottom: 1px solid var(--ink);
    padding-bottom: 18px;
  }
  header div {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }
  header span,
  header p,
  header small,
  header button,
  li {
    font-family: 'Recursive Variable', monospace;
    font-variation-settings: 'MONO' 1;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  header span {
    padding: 6px 8px;
    color: white;
    background: var(--orange);
    font-size: 13px;
    font-weight: 800;
  }
  header p {
    font-size: 13px;
    font-weight: 700;
  }
  header small {
    color: var(--muted);
    font-size: 13px;
  }
  header button {
    flex-shrink: 0;
    white-space: nowrap;
    border: 0;
    padding: 10px;
    background: transparent;
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
  }
  .showcase-dialog > header {
    position: sticky;
    z-index: 3;
    top: 0;
    margin: -24px -24px 0;
    padding: 24px 24px 18px;
    background: var(--paper-bright);
  }
  .showcase-intro {
    padding: clamp(38px, 7vw, 80px) 0 45px;
  }
  h2 {
    max-width: 850px;
    font-size: clamp(56px, 9vw, 112px);
    line-height: 0.85;
    overflow-wrap: anywhere;
  }
  .showcase-intro > div {
    display: grid;
    grid-template-columns: minmax(0, 760px);
    gap: 16px;
    max-width: 760px;
    margin: 40px 0 0;
  }
  .showcase-intro > div p {
    font-size: 17px;
    line-height: 1.52;
  }
  .showcase-intro > div p + p {
    color: var(--muted);
  }
  .showcase-intro > div .project-credit {
    grid-column: 1 / -1;
    padding: 12px 14px;
    border-left: 4px solid var(--orange);
    color: var(--ink);
    background: rgba(232, 255, 98, 0.34);
    font-family: 'Recursive Variable', monospace;
    font-size: 13px;
    font-variation-settings: 'MONO' 1;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .project-credit a {
    color: var(--blue-dark);
    text-underline-offset: 3px;
  }
  .showcase-intro > div .project-source-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    color: var(--ink);
    font-family: 'Recursive Variable', monospace;
    font-size: 13px;
    font-variation-settings: 'MONO' 1;
    font-weight: 750;
    letter-spacing: 0.04em;
    line-height: 1.6;
    text-transform: uppercase;
  }
  .project-source-links a {
    display: inline-flex;
    align-items: center;
    padding: 10px 14px;
    border: 1px solid var(--ink);
    border-radius: var(--radius-small);
    color: var(--paper-bright);
    background: var(--ink);
    text-decoration: none;
  }
  .project-source-links a:hover {
    background: var(--blue-dark);
  }
  .project-source-links a:focus-visible {
    outline: 3px solid var(--blue);
    outline-offset: 3px;
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin: 26px 0 0;
    padding: 0;
    max-width: 760px;
    list-style: none;
  }
  li {
    color: var(--muted);
    font-family: 'IBM Plex Sans Variable', sans-serif;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
  }
  .showcase-media {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  .continuity {
    margin: 0 0 50px;
    padding: 26px 0 0;
    border-top: 2px solid var(--ink);
  }
  .continuity-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 30px;
    margin-bottom: 22px;
  }
  .continuity-heading span,
  .continuity-track article > span {
    color: var(--orange-text);
    font-family: 'Recursive Variable', monospace;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .continuity-heading h3 {
    font-size: clamp(29px, 4vw, 48px);
  }
  .continuity-track {
    display: flex;
    flex-wrap: wrap;
    gap: 1px;
    background: var(--ink);
    border: 1px solid var(--ink);
    border-radius: var(--radius-panel);
  }
  .continuity-track article:first-child {
    border-radius: var(--radius-panel) 0 0 var(--radius-panel);
  }
  .continuity-track article:last-child {
    border-radius: 0 var(--radius-panel) var(--radius-panel) 0;
  }
  .continuity-track article {
    flex: 1 1 200px;
    min-width: 0;
    position: relative;
    padding: 18px 14px 22px;
    background: var(--paper);
  }
  .continuity-track article + article {
    border-left: 0;
  }
  .continuity-track article::before {
    position: absolute;
    top: -5px;
    left: 14px;
    width: 9px;
    height: 9px;
    border: 1px solid var(--ink);
    border-radius: 50%;
    background: var(--acid);
    content: '';
  }
  .continuity-track h4 {
    margin-top: 13px;
    font-family: 'Recursive Variable', sans-serif;
    font-size: 18px;
    line-height: 1;
  }
  .continuity-track p {
    margin-top: 10px;
    color: var(--ink);
    font-size: 15px;
    line-height: 1.4;
  }
  .showcase-media article {
    min-width: 0;
    padding: 10px;
    background: var(--paper);
    border: 1px solid rgba(21, 27, 42, 0.45);
    border-radius: var(--radius-panel);
  }
  .showcase-media article.wide {
    grid-column: 1 / -1;
  }
  .image-zoom-trigger {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    overflow: hidden;
    border: 0;
    background: #cbd2d8;
    cursor: zoom-in;
  }
  .image-zoom-trigger img {
    display: block;
    width: 100%;
    height: clamp(260px, 26vw, 360px);
    margin: 0 auto;
    object-fit: contain;
    background: #cbd2d8;
    transition: transform 180ms ease, filter 180ms ease;
  }
  .image-zoom-trigger span {
    position: absolute;
    right: 10px;
    bottom: 10px;
    padding: 7px 9px;
    border: 1px solid var(--acid);
    color: var(--ink);
    background: var(--acid);
    font-family: 'Recursive Variable', monospace;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.05em;
    opacity: 0;
    text-transform: uppercase;
    transform: translateY(8px);
    transition: opacity 160ms ease, transform 160ms ease;
  }
  .image-zoom-trigger:hover img,
  .image-zoom-trigger:focus-visible img {
    filter: brightness(0.82);
    transform: scale(1.025);
  }
  .image-zoom-trigger:hover span,
  .image-zoom-trigger:focus-visible span {
    opacity: 1;
    transform: none;
  }
  .image-zoom-trigger:focus-visible {
    outline: 3px solid var(--orange);
    outline-offset: 3px;
  }
  @media (hover: none) {
    .image-zoom-trigger span {
      opacity: 1;
      transform: none;
    }
  }
  video {
    border-radius: var(--radius-small);
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: contain;
    background: #151b2a;
  }
  video.cropped {
    max-width: 760px;
    margin-inline: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }
  iframe {
    border-radius: var(--radius-small);
    display: block;
    width: 100%;
    height: clamp(260px, 26vw, 360px);
    border: 0;
    background: #151b2a;
  }
  .showcase-media article > p {
    padding: 12px 4px 4px;
    color: var(--ink);
    font-size: 15px;
    line-height: 1.45;
  }
  .image-lightbox {
    position: fixed;
    z-index: 110;
    display: grid;
    inset: 0;
    place-items: center;
    padding: 28px;
    background: rgba(10, 18, 35, 0.94);
    backdrop-filter: blur(10px);
  }
  .image-lightbox-panel {
    width: min(1440px, 100%);
    max-height: 100%;
    overflow: auto;
    border: 1px solid var(--acid);
    padding: 14px;
    color: var(--paper-bright);
    background: var(--ink);
    box-shadow: 10px 10px 0 rgba(232, 255, 98, 0.3);
  }
  .image-lightbox-panel header {
    padding: 0 0 10px;
    border-color: rgba(232, 255, 98, 0.5);
  }
  .image-lightbox-panel header > span {
    padding: 0;
    background: transparent;
    color: var(--acid);
    font-family: 'Recursive Variable', monospace;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .image-lightbox-panel header button {
    color: var(--acid);
  }
  .lightbox-image img {
    display: block;
    width: 100%;
    max-height: calc(100vh - 150px);
    margin-top: 14px;
    object-fit: contain;
    background: #cbd2d8;
  }
  .lightbox-image {
    position: relative;
  }
  .ai-watermark {
    position: absolute;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    padding: 9px 14px;
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 4px;
    background: rgba(21, 27, 42, 0.9);
    color: white;
    font: 800 14px/1.3 'Recursive Variable', monospace;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    pointer-events: none;
    white-space: nowrap;
  }
  .image-lightbox-panel > p {
    max-width: 850px;
    padding: 12px 4px 2px;
    color: rgba(248, 247, 241, 0.78);
    font-size: 13px;
    line-height: 1.45;
  }
  @media (max-width: 800px) {
    .continuity-track {
      flex-direction: column;
    }
    .continuity-track article {
      flex-basis: auto;
    }
    .continuity-track article:first-child {
      border-radius: var(--radius-panel) var(--radius-panel) 0 0;
    }
    .continuity-track article:last-child {
      border-radius: 0 0 var(--radius-panel) var(--radius-panel);
    }
    .continuity-track article + article {
      border-top: 1px solid var(--ink);
      border-left: 0;
    }
  }
  @media (max-width: 650px) {
    .dialog-backdrop {
      padding: 0;
    }
    .showcase-dialog {
      margin: 0;
      min-height: 100vh;
      padding: 16px;
      box-shadow: none;
    }
    .showcase-dialog > header {
      margin: -16px -16px 0;
      padding: 16px 16px 14px;
    }
    .showcase-dialog::after {
      width: 34px;
      height: 34px;
    }
    header div p {
      display: none;
    }
    .showcase-intro > div,
    .showcase-media {
      grid-template-columns: 1fr;
    }
    h2 {
      font-size: clamp(46px, 15vw, 64px);
    }
    .showcase-media article.wide {
      grid-column: auto;
    }
    .image-lightbox {
      padding: 12px;
    }
    .continuity-heading {
      display: block;
    }
    .continuity-heading h3 {
      margin-top: 8px;
    }
  }
</style>
