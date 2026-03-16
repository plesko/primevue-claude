export { AppPreset } from './preset'
export { primitive } from './tokens/primitive'
export { semantic } from './tokens/semantic'
export { components } from './tokens/components'

// Re-export theme utilities so consumers don't need to import from @primeuix directly
export {
  definePreset,
  updatePreset,
  updatePrimaryPalette,
  updateSurfacePalette,
  usePreset,
  $dt,
  palette,
} from '@primeuix/themes'
