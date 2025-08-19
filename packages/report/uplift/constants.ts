// Allowed dimensions for uplift reports
export const UPLIFT_DIMENSIONS = {
  IMAGE_HOOK_CATEGORIES: 'IMAGE_HOOK_CATEGORIES',
  SUBJECTS: 'SUBJECTS',
  IMAGE_SCENE: 'IMAGE_SCENE',
  EXECUTION_STYLES: 'EXECUTION_STYLES',
  VIDEO_CAMERAS: 'VIDEO_CAMERAS',
  VIDEO_SCENES: 'VIDEO_SCENES',
  OBJECTS: 'OBJECTS',
  EMOTIONS: 'EMOTIONS',
  IMAGE_CAMERA: 'IMAGE_CAMERA',
  VIDEO_HOOK_CATEGORIES: 'VIDEO_HOOK_CATEGORIES'
} as const;

export type UpliftDimension = (typeof UPLIFT_DIMENSIONS)[keyof typeof UPLIFT_DIMENSIONS];

// Dimension options for UI
export const UPLIFT_DIMENSION_OPTIONS = [
  { id: 'IMAGE_HOOK_CATEGORIES', value: 'IMAGE_HOOK_CATEGORIES', label: 'Image Hook Categories' },
  { id: 'SUBJECTS', value: 'SUBJECTS', label: 'Subjects' },
  { id: 'IMAGE_SCENE', value: 'IMAGE_SCENE', label: 'Image Scene' },
  { id: 'EXECUTION_STYLES', value: 'EXECUTION_STYLES', label: 'Execution Styles' },
  { id: 'VIDEO_CAMERAS', value: 'VIDEO_CAMERAS', label: 'Video Cameras' },
  { id: 'VIDEO_SCENES', value: 'VIDEO_SCENES', label: 'Video Scenes' },
  { id: 'OBJECTS', value: 'OBJECTS', label: 'Objects' },
  { id: 'EMOTIONS', value: 'EMOTIONS', label: 'Emotions' },
  { id: 'IMAGE_CAMERA', value: 'IMAGE_CAMERA', label: 'Image Camera' },
  { id: 'VIDEO_HOOK_CATEGORIES', value: 'VIDEO_HOOK_CATEGORIES', label: 'Video Hook Categories' }
] as const;

// Default dimensions to show initially
export const DEFAULT_UPLIFT_DIMENSIONS: UpliftDimension[] = [
  UPLIFT_DIMENSIONS.OBJECTS,
  UPLIFT_DIMENSIONS.EMOTIONS,
  UPLIFT_DIMENSIONS.IMAGE_CAMERA,
  UPLIFT_DIMENSIONS.SUBJECTS
];

// Allowed metrics for uplift reports
export const UPLIFT_METRICS = {
  CTR: 'CTR',
  CPC: 'CPC'
} as const;

export type UpliftMetric = (typeof UPLIFT_METRICS)[keyof typeof UPLIFT_METRICS];

// Validation functions
export function isValidUpliftDimension(dimension: string): dimension is UpliftDimension {
  return Object.values(UPLIFT_DIMENSIONS).includes(dimension as UpliftDimension);
}

export function isValidUpliftMetric(metric: string): metric is UpliftMetric {
  return Object.values(UPLIFT_METRICS).includes(metric as UpliftMetric);
}
