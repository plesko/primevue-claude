/**
 * Semantic tokens — map primitive values to design intent.
 * These define how the brand palette is applied across
 * light/dark modes, primary actions, and surfaces.
 */
export const semantic = {
  // Primary color scale maps to our brand palette
  primary: {
    50:  '{brand.50}',
    100: '{brand.100}',
    200: '{brand.200}',
    300: '{brand.300}',
    400: '{brand.400}',
    500: '{brand.500}',
    600: '{brand.600}',
    700: '{brand.700}',
    800: '{brand.800}',
    900: '{brand.900}',
    950: '{brand.950}',
  },

  colorScheme: {
    light: {
      primary: {
        color:        '{brand.500}',
        inverseColor: '#ffffff',
        hoverColor:   '{brand.600}',
        activeColor:  '{brand.700}',
      },
      highlight: {
        background:      '{brand.500}',
        focusBackground: '{brand.600}',
        color:           '#ffffff',
        focusColor:      '#ffffff',
      },
      // Neutral surface — slate for light mode
      surface: {
        0:   '#ffffff',
        50:  '{slate.50}',
        100: '{slate.100}',
        200: '{slate.200}',
        300: '{slate.300}',
        400: '{slate.400}',
        500: '{slate.500}',
        600: '{slate.600}',
        700: '{slate.700}',
        800: '{slate.800}',
        900: '{slate.900}',
        950: '{slate.950}',
      },
    },
    dark: {
      primary: {
        color:        '{brand.400}',
        inverseColor: '{brand.950}',
        hoverColor:   '{brand.300}',
        activeColor:  '{brand.200}',
      },
      highlight: {
        background:      'rgba(14, 165, 233, 0.16)',
        focusBackground: 'rgba(14, 165, 233, 0.24)',
        color:           'rgba(255,255,255,.87)',
        focusColor:      'rgba(255,255,255,.87)',
      },
      // Neutral surface — zinc for dark mode
      surface: {
        0:   '#ffffff',
        50:  '{zinc.50}',
        100: '{zinc.100}',
        200: '{zinc.200}',
        300: '{zinc.300}',
        400: '{zinc.400}',
        500: '{zinc.500}',
        600: '{zinc.600}',
        700: '{zinc.700}',
        800: '{zinc.800}',
        900: '{zinc.900}',
        950: '{zinc.950}',
      },
    },
  },
} as const
