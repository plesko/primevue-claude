/**
 * Primitive tokens — raw values with no semantic meaning.
 * These form the foundation of the design system palette.
 * Other token layers reference these by name, e.g. '{brand.500}'.
 */
export const primitive = {
  // Brand color — sky blue
  brand: {
    50:  '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
    950: '#082f49',
  },
} as const
