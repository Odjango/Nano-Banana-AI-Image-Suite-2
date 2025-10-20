export enum Feature {
  ImageAnalysis = 'ImageAnalysis',
  ImageMerging = 'ImageMerging',
  ImageEditing = 'ImageEditing',
  BackgroundEditing = 'BackgroundEditing',
  RestorationColorization = 'RestorationColorization',
  ImageExpansion = 'ImageExpansion',
  ClothingTryOn = 'ClothingTryOn',
  ArtisticPortrait = 'ArtisticPortrait',
  MoviePoster = 'MoviePoster',
  ImageGeneration = 'ImageGeneration',
}

export type Language = 'en' | 'ar' | 'fr' | 'es';

export interface Translation {
  title: string;
  description: string;
  button: string;
}

export type Translations = {
  [key in Feature]: Translation;
};

export interface FeatureConfig {
  id: Feature;
  icon: React.ComponentType<{ className?: string }>;
  maxImages: number;
}
