import { Feature, type Translations, type FeatureConfig } from './types';
import { AnalysisIcon, MergeIcon, EditIcon, BackgroundIcon, RestoreIcon, ExpandIcon, ShirtIcon, PortraitIcon, MovieIcon, GenerateIcon } from './components/icons';

export const FEATURES_CONFIG: FeatureConfig[] = [
  { id: Feature.ImageAnalysis, icon: AnalysisIcon, maxImages: 1 },
  { id: Feature.ImageMerging, icon: MergeIcon, maxImages: 5 },
  { id: Feature.ImageEditing, icon: EditIcon, maxImages: 1 },
  { id: Feature.BackgroundEditing, icon: BackgroundIcon, maxImages: 1 },
  { id: Feature.RestorationColorization, icon: RestoreIcon, maxImages: 1 },
  { id: Feature.ImageExpansion, icon: ExpandIcon, maxImages: 1 },
  { id: Feature.ClothingTryOn, icon: ShirtIcon, maxImages: 1 },
  { id: Feature.ArtisticPortrait, icon: PortraitIcon, maxImages: 1 },
  { id: Feature.MoviePoster, icon: MovieIcon, maxImages: 5 },
  { id: Feature.ImageGeneration, icon: GenerateIcon, maxImages: 0 },
];

export const MOVIE_GENRES = ['Romantic', 'Comedy', 'Action', 'Drama', 'Historical', 'Thriller', 'Horror', 'Fantasy', 'Sci-Fi'];

export const TRANSLATIONS: { [lang: string]: { appTitle: string; features: Translations } } = {
  en: {
    appTitle: 'Nano Banana AI Image Suite',
    features: {
      [Feature.ImageAnalysis]: { title: 'Image Analysis', description: 'Upload an image to get a detailed description in Arabic and English.', button: 'Analyze Image' },
      [Feature.ImageMerging]: { title: 'Image Merging', description: 'Merge up to five images with a descriptive prompt.', button: 'Merge Images' },
      [Feature.ImageEditing]: { title: 'Image Editing', description: 'Upload an image and describe the edits you want.', button: 'Edit Image' },
      [Feature.BackgroundEditing]: { title: 'Background Editing', description: 'Remove or replace the background of your image.', button: 'Edit Background' },
      [Feature.RestorationColorization]: { title: 'Restoration & Colorization', description: 'Restore old photos or colorize black-and-white images.', button: 'Start Task' },
      [Feature.ImageExpansion]: { title: 'Image Expansion', description: 'Intelligently expand your image in any direction.', button: 'Expand Image' },
      [Feature.ClothingTryOn]: { title: 'Virtual Clothing Try-On', description: 'Try on clothes from an image or a text prompt.', button: 'Try On Clothes' },
      [Feature.ArtisticPortrait]: { title: 'Artistic Portrait', description: 'Generate a professional artistic portrait from a photo.', button: 'Create Portrait' },
      [Feature.MoviePoster]: { title: 'Movie Poster Generator', description: 'Create a movie poster with actors, genre, and details.', button: 'Generate Poster' },
      [Feature.ImageGeneration]: { title: 'Image Generation', description: 'Create a brand new image from a text description.', button: 'Generate Image' },
    },
  },
  ar: {
    appTitle: 'مجموعة نانو بنانا للصور بالذكاء الاصطناعي',
    features: {
      [Feature.ImageAnalysis]: { title: 'تحليل الصور', description: 'ارفع صورة للحصول على وصف تفصيلي باللغتين العربية والإنجليزية.', button: 'تحليل الصورة' },
      [Feature.ImageMerging]: { title: 'دمج الصور', description: 'ادمج حتى خمس صور مع وصف نصي توجيهي.', button: 'دمج الصور' },
      [Feature.ImageEditing]: { title: 'تعديل الصور', description: 'ارفع صورة ووصف التعديلات التي تريدها.', button: 'تعديل الصورة' },
      [Feature.BackgroundEditing]: { title: 'تعديل الخلفية', description: 'أزل أو استبدل خلفية صورتك.', button: 'تعديل الخلفية' },
      [Feature.RestorationColorization]: { title: 'ترميم وتلوين', description: 'قم بترميم الصور القديمة أو تلوين الصور بالأبيض والأسود.', button: 'بدء المهمة' },
      [Feature.ImageExpansion]: { title: 'توسيع الصور', description: 'قم بتوسيع صورتك بذكاء في أي اتجاه.', button: 'توسيع الصورة' },
      [Feature.ClothingTryOn]: { title: 'تجربة ملابس افتراضية', description: 'جرب ملابس من صورة أو من وصف نصي.', button: 'تجربة الملابس' },
      [Feature.ArtisticPortrait]: { title: 'بورتريه فني', description: 'أنشئ بورتريه فني احترافي من صورة.', button: 'إنشاء بورتريه' },
      [Feature.MoviePoster]: { title: 'مولد ملصقات الأفلام', description: 'صمم ملصق فيلم مع الممثلين والنوع والتفاصيل.', button: 'إنشاء ملصق' },
      [Feature.ImageGeneration]: { title: 'توليد الصور', description: 'أنشئ صورة جديدة كليًا من وصف نصي.', button: 'توليد صورة' },
    },
  },
  fr: {
    appTitle: "Suite d'Images IA Nano Banana",
    features: {
      [Feature.ImageAnalysis]: { title: "Analyse d'Image", description: "Téléchargez une image pour obtenir une description détaillée en arabe et en anglais.", button: "Analyser l'Image" },
      [Feature.ImageMerging]: { title: "Fusion d'Images", description: "Fusionnez jusqu'à cinq images avec une instruction descriptive.", button: 'Fusionner les Images' },
      [Feature.ImageEditing]: { title: "Édition d'Image", description: 'Téléchargez une image et décrivez les modifications souhaitées.', button: "Éditer l'Image" },
      [Feature.BackgroundEditing]: { title: "Édition de l'Arrière-plan", description: "Supprimez ou remplacez l'arrière-plan de votre image.", button: "Éditer l'Arrière-plan" },
      [Feature.RestorationColorization]: { title: 'Restauration & Colorisation', description: 'Restaurez de vieilles photos ou colorisez des images en noir et blanc.', button: 'Démarrer la Tâche' },
      [Feature.ImageExpansion]: { title: "Expansion d'Image", description: "Étendez intelligemment votre image dans n'importe quelle direction.", button: "Étendre l'Image" },
      [Feature.ClothingTryOn]: { title: 'Essayage Virtuel de Vêtements', description: "Essayez des vêtements à partir d'une image ou d'une instruction textuelle.", button: 'Essayer les Vêtements' },
      [Feature.ArtisticPortrait]: { title: 'Portrait Artistique', description: "Générez un portrait artistique professionnel à partir d'une photo.", button: 'Créer un Portrait' },
      [Feature.MoviePoster]: { title: "Générateur d'Affiches de Film", description: "Créez une affiche de film avec des acteurs, un genre et des détails.", button: "Générer l'Affiche" },
      [Feature.ImageGeneration]: { title: "Génération d'Image", description: "Créez une toute nouvelle image à partir d'une description textuelle.", button: "Générer l'Image" },
    },
  },
  es: {
    appTitle: 'Suite de Imágenes IA Nano Banana',
    features: {
      [Feature.ImageAnalysis]: { title: 'Análisis de Imagen', description: 'Sube una imagen para obtener una descripción detallada en árabe e inglés.', button: 'Analizar Imagen' },
      [Feature.ImageMerging]: { title: 'Fusión de Imágenes', description: 'Fusiona hasta cinco imágenes con una descripción textual.', button: 'Fusionar Imágenes' },
      [Feature.ImageEditing]: { title: 'Edición de Imagen', description: 'Sube una imagen y describe las ediciones que deseas.', button: 'Editar Imagen' },
      [Feature.BackgroundEditing]: { title: 'Edición de Fondo', description: 'Elimina o reemplaza el fondo de tu imagen.', button: 'Editar Fondo' },
      [Feature.RestorationColorization]: { title: 'Restauración y Coloración', description: 'Restaura fotos antiguas o colorea imágenes en blanco y negro.', button: 'Iniciar Tarea' },
      [Feature.ImageExpansion]: { title: 'Expansión de Imagen', description: 'Expande inteligentemente tu imagen en cualquier dirección.', button: 'Expandir Imagen' },
      [Feature.ClothingTryOn]: { title: 'Prueba Virtual de Ropa', description: 'Pruébate ropa de una imagen o de una descripción textual.', button: 'Probar Ropa' },
      [Feature.ArtisticPortrait]: { title: 'Retrato Artístico', description: 'Genera un retrato artístico profesional a partir de una foto.', button: 'Crear Retrato' },
      [Feature.MoviePoster]: { title: 'Generador de Pósteres de Película', description: 'Crea un póster de película con actores, género y detalles.', button: 'Generar Póster' },
      [Feature.ImageGeneration]: { title: 'Generación de Imagen', description: 'Crea una imagen completamente nueva a partir de una descripción textual.', button: 'Generar Imagen' },
    },
  },
};
