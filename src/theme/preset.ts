import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
import { primitive } from './tokens/primitive'
import { semantic } from './tokens/semantic'
import type { ComponentsDesignTokens } from '@primeuix/themes/types'
import { components as _components } from './tokens/components'

const components = _components as ComponentsDesignTokens

/**
 * AppPreset — the single source of truth for the application theme.
 *
 * Built on top of Aura with our brand palette wired in at the
 * primitive → semantic → component token layers.
 *
 * To swap the brand color, edit src/theme/tokens/primitive.ts.
 * To change how semantic roles map, edit src/theme/tokens/semantic.ts.
 * To override individual components, edit src/theme/tokens/components.ts.
 */
export const AppPreset = definePreset(Aura, {
  primitive,
  semantic,
  components,
})
