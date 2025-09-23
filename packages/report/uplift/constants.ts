import { UpliftDimension } from '../types';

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

export const UPLIFT_DIMENSION_OPTIONS = [
  {
    id: 'IMAGE_HOOK_CATEGORIES',
    value: 'IMAGE_HOOK_CATEGORIES',
    label: 'Image Hook Categories',
    lowerCase: 'imageHookCategories'
  },
  { id: 'SUBJECTS', value: 'SUBJECTS', label: 'Subjects', lowerCase: 'subjects' },
  { id: 'IMAGE_SCENE', value: 'IMAGE_SCENE', label: 'Image Scene', lowerCase: 'imageScene' },
  {
    id: 'EXECUTION_STYLES',
    value: 'EXECUTION_STYLES',
    label: 'Execution Styles',
    lowerCase: 'executionStyles'
  },
  {
    id: 'VIDEO_CAMERAS',
    value: 'VIDEO_CAMERAS',
    label: 'Video Cameras',
    lowerCase: 'videoCameras'
  },
  { id: 'VIDEO_SCENES', value: 'VIDEO_SCENES', label: 'Video Scenes', lowerCase: 'videoScenes' },
  { id: 'OBJECTS', value: 'OBJECTS', label: 'Objects', lowerCase: 'objects' },
  { id: 'EMOTIONS', value: 'EMOTIONS', label: 'Emotions', lowerCase: 'emotions' },
  { id: 'IMAGE_CAMERA', value: 'IMAGE_CAMERA', label: 'Image Camera', lowerCase: 'imageCamera' },
  {
    id: 'VIDEO_HOOK_CATEGORIES',
    value: 'VIDEO_HOOK_CATEGORIES',
    label: 'Video Hook Categories',
    lowerCase: 'videoHookCategories'
  }
] as const;

// Default dimensions to show initially
export const DEFAULT_UPLIFT_DIMENSIONS: UpliftDimension[] = [
  UPLIFT_DIMENSIONS.OBJECTS,
  UPLIFT_DIMENSIONS.EMOTIONS,
  UPLIFT_DIMENSIONS.IMAGE_CAMERA,
  UPLIFT_DIMENSIONS.SUBJECTS
];
