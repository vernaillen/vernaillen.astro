// A handful of YAML content fields (index.yml's `about.description`, FAQ
// answers) are plain text with the occasional `[label](url)` markdown link.
// These aren't full content-collection bodies, so they don't go through the
// remark/Shiki pipeline — just convert the one construct used. Links to the
// site itself (`/about`) stay in the same tab.
export function renderInlineMarkdown(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const external = href.startsWith('/') ? '' : ' target="_blank" rel="noopener noreferrer"'
    return `<a href="${href}" class="underline underline-offset-4 hover:text-(--color-accent)"${external}>${label}</a>`
  })
}
