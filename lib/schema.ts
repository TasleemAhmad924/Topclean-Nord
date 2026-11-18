/** Serialises JSON-LD for a <script> tag without allowing `</script>` breakouts. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
