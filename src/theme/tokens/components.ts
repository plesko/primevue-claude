/**
 * Component tokens — per-component design token overrides.
 *
 * Use this layer when you need a component to deviate from
 * what the semantic tokens would produce. Prefer semantic
 * token changes (primitive.ts / semantic.ts) for global
 * changes — only reach into this layer for component-specific
 * exceptions.
 *
 * Reference: https://primevue.org/theming/styled/#component
 *
 * Example:
 * ```
 * card: {
 *   colorScheme: {
 *     light: { root: { background: '{surface.0}' } },
 *     dark:  { root: { background: '{surface.900}' } },
 *   },
 * },
 * ```
 */
export const components: Record<string, unknown> = {
  // Add component-level overrides here
}
