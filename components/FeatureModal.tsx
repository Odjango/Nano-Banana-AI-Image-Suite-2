import React, { useState, useCallback } from 'react';
import { Feature, Language } from '../types';
import { TRANSLATIONS, FEATURES_CONFIG, MOVIE_GENRES } from '../constants';
import { analyzeImage, generateOrEditImage } from '../services/geminiService';
import { CloseIcon, UploadIcon } from './icons';

interface ImageFile {
  id: string;
  file: File;
  preview: string;
}

const ImageUploader: React.FC<{ maxFiles: number, images: ImageFile[], setImages: React.Dispatch<React.SetStateAction<ImageFile[]>> }> = ({ maxFiles, images, setImages }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).slice(0, maxFiles - images.length);
      const newImages = files.map(file => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      }));
      setImages(prev => [...prev, ...newImages]);
    }
  };

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  return (
    <div>
      <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-300 dark:border-gray-600 px-6 py-10">
        <div className="text-center">
          <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4 flex text-sm leading-6 text-gray-600 dark:text-gray-400">
            <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-semibold text-gray-800 focus-within:outline-none focus-within:ring-2 focus-within:ring-gray-500 focus-within:ring-offset-2 hover:text-black dark:text-gray-300 dark:hover:text-white">
              <span>Upload files</span>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*" onChange={handleFileChange} disabled={images.length >= maxFiles} />
            </label>
            <p className="ps-1">or drag and drop</p>
          </div>
          <p className="text-xs leading-5 text-gray-500">PNG, JPG, GIF up to 10MB. Max {maxFiles} files.</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {images.map(image => (
          <div key={image.id} className="relative group">
            <img src={image.preview} alt="preview" className="w-full h-24 object-cover rounded-md" />
            <button onClick={() => removeImage(image.id)} className="absolute top-1 right-1 bg-gray-800 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black">
              <CloseIcon className="w-3 h-3"/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};


const FeatureModal: React.FC<{ feature: Feature | null, lang: Language, onClose: () => void }> = ({ feature, lang, onClose }) => {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  
  // Specific states for complex features
  const [subFeature, setSubFeature] = useState<string>('');
  const [movieData, setMovieData] = useState({ title: '', actors: '', director: '', producer: '', summary: '', genre: MOVIE_GENRES[0], keepClothes: false });
  const [expansionData, setExpansionData] = useState({ direction: 'right', percentage: 25 });

  const resetState = useCallback(() => {
    setImages([]);
    setPrompt('');
    setLoading(false);
    setError(null);
    setResult(null);
    setSubFeature('');
    setMovieData({ title: '', actors: '', director: '', producer: '', summary: '', genre: MOVIE_GENRES[0], keepClothes: false });
    setExpansionData({ direction: 'right', percentage: 25 });
  }, []);

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSubmit = async () => {
    if (!feature) return;
    if (images.length === 0 && feature !== Feature.ImageGeneration) {
      setError('Please upload an image.');
      return;
    }
    if (prompt === '' && feature !== Feature.ImageAnalysis && feature !== Feature.ArtisticPortrait) {
        if(!(feature === Feature.RestorationColorization && subFeature) && !(feature === Feature.BackgroundEditing && subFeature === 'remove')) {
            setError('Please provide a prompt.');
            return;
        }
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let apiResult: string | null = null;
      let fullPrompt = prompt;

      switch(feature) {
        case Feature.ImageAnalysis:
          apiResult = await analyzeImage(images[0].file);
          break;
        case Feature.ImageMerging:
          fullPrompt = `Merge these images into a single cohesive scene based on the following instructions: ${prompt}. Maintain character facial consistency across images.`;
          apiResult = await generateOrEditImage(fullPrompt, images);
          break;
        case Feature.ImageEditing:
          apiResult = await generateOrEditImage(prompt, images);
          break;
        case Feature.BackgroundEditing:
          fullPrompt = subFeature === 'remove' ? 'Remove the background from this image, making it transparent.' : `Replace the background of this image with: ${prompt}.`;
          apiResult = await generateOrEditImage(fullPrompt, images);
          break;
        case Feature.RestorationColorization:
          fullPrompt = subFeature === 'restore' ? 'Restore this old or damaged photo, fixing imperfections and improving quality.' : 'Colorize this black and white photograph with realistic and vibrant colors.';
          apiResult = await generateOrEditImage(fullPrompt, images);
          break;
        case Feature.ImageExpansion:
          fullPrompt = `Expand this image to the ${expansionData.direction} by approximately ${expansionData.percentage}%, intelligently generating the missing areas while maintaining visual consistency.`;
          apiResult = await generateOrEditImage(fullPrompt, images);
          break;
        case Feature.ClothingTryOn:
          // Assuming the first image is the person, subsequent ones are clothes
          const personImage = images[0];
          const clothingImages = images.slice(1);
          if (clothingImages.length > 0) {
            fullPrompt = `Place the clothing from the subsequent image(s) onto the person in the first image realistically. Keep the person's face and features intact. Additional instructions: ${prompt}`;
            apiResult = await generateOrEditImage(fullPrompt, [personImage, ...clothingImages]);
          } else {
            fullPrompt = `Dress the person in this image in the following outfit: ${prompt}. Keep the person's face and features intact.`;
            apiResult = await generateOrEditImage(fullPrompt, [personImage]);
          }
          break;
        case Feature.ArtisticPortrait:
          fullPrompt = "Transform this photo into a professional, artistic portrait. Preserve the fine facial details and likeness of the subject.";
          apiResult = await generateOrEditImage(fullPrompt, images);
          break;
        case Feature.MoviePoster:
          const outfitInstruction = movieData.keepClothes ? "Keep the actors' original clothes." : "Design new outfits for the actors that match the movie's genre.";
          fullPrompt = `Create a professional movie poster for a ${movieData.genre} film.
          Title: ${movieData.title}
          Actors: ${movieData.actors}
          Director: ${movieData.director}, Producer: ${movieData.producer}
          Summary: ${movieData.summary}
          ${outfitInstruction}
          Ensure the actors' faces from the provided images are clear, recognizable, and integrated seamlessly. Adjust their poses, lighting, and expressions to fit the poster's theme.`;
          apiResult = await generateOrEditImage(fullPrompt, images);
          break;
        case Feature.ImageGeneration:
          apiResult = await generateOrEditImage(prompt, []);
          break;
      }

      setResult(apiResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  if (!feature) return null;

  const config = FEATURES_CONFIG.find(f => f.id === feature)!;
  const t = TRANSLATIONS[lang].features[feature];

  const renderContent = () => (
    <>
      {config.maxImages > 0 && <ImageUploader maxFiles={config.maxImages} images={images} setImages={setImages} />}

      {feature === Feature.RestorationColorization && (
        <div className="my-4">
          <label className="block text-sm font-medium leading-6">Task</label>
          <select value={subFeature} onChange={e => setSubFeature(e.target.value)} className="mt-2 block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-gray-500 sm:text-sm sm:leading-6">
            <option value="">Select a task...</option>
            <option value="restore">Restore Photo</option>
            <option value="colorize">Colorize Photo</option>
          </select>
        </div>
      )}

      {feature === Feature.BackgroundEditing && (
        <div className="my-4">
          <label className="block text-sm font-medium leading-6">Action</label>
          <select value={subFeature} onChange={e => setSubFeature(e.target.value)} className="mt-2 block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-gray-500 sm:text-sm sm:leading-6">
            <option value="">Select an action...</option>
            <option value="remove">Remove Background</option>
            <option value="replace">Replace Background</option>
          </select>
        </div>
      )}
      
      {feature === Feature.ImageExpansion && (
        <div className="my-4 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Direction</label>
            <select value={expansionData.direction} onChange={e => setExpansionData({...expansionData, direction: e.target.value})} className="mt-1 block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500 sm:text-sm">
              <option value="top">Top</option><option value="bottom">Bottom</option><option value="left">Left</option><option value="right">Right</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Percentage</label>
            <input type="number" value={expansionData.percentage} onChange={e => setExpansionData({...expansionData, percentage: parseInt(e.target.value)})} className="mt-1 block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500 sm:text-sm" min="10" max="100" step="5" />
          </div>
        </div>
      )}
      
      {feature === Feature.MoviePoster && (
        <div className="my-4 space-y-3">
          <input type="text" placeholder="Film Title" value={movieData.title} onChange={e => setMovieData({...movieData, title: e.target.value})} className="block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500"/>
          <input type="text" placeholder="Actor Names" value={movieData.actors} onChange={e => setMovieData({...movieData, actors: e.target.value})} className="block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500"/>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Director" value={movieData.director} onChange={e => setMovieData({...movieData, director: e.target.value})} className="block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500"/>
            <input type="text" placeholder="Producer" value={movieData.producer} onChange={e => setMovieData({...movieData, producer: e.target.value})} className="block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500"/>
          </div>
          <select value={movieData.genre} onChange={e => setMovieData({...movieData, genre: e.target.value})} className="block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500">
            {MOVIE_GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <textarea value={movieData.summary} onChange={e => setMovieData({...movieData, summary: e.target.value})} placeholder="Short Summary" rows={2} className="block w-full rounded-md border-0 py-1.5 px-2 bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-gray-500"></textarea>
          <div className="flex items-center">
            <input id="keepClothes" type="checkbox" checked={movieData.keepClothes} onChange={e => setMovieData({...movieData, keepClothes: e.target.checked})} className="h-4 w-4 rounded border-gray-300 text-gray-800 focus:ring-gray-500" />
            <label htmlFor="keepClothes" className="ms-2 block text-sm">Keep actors' original clothes</label>
          </div>
        </div>
      )}

      {![Feature.ImageAnalysis, Feature.ArtisticPortrait, Feature.ImageExpansion].includes(feature) && (feature !== Feature.RestorationColorization || !subFeature) && (feature !== Feature.BackgroundEditing || subFeature !== 'remove') && (
        <div className="my-4">
          <label htmlFor="prompt" className="block text-sm font-medium leading-6">Prompt</label>
          <textarea id="prompt" value={prompt} onChange={e => setPrompt(e.target.value)} rows={3} className="mt-2 block w-full rounded-md border-0 py-1.5 px-2 text-black dark:text-white bg-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-500 sm:text-sm sm:leading-6"></textarea>
        </div>
      )}
    </>
  );

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-4" onClick={handleClose}>
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-900 z-10">
          <h2 className="text-2xl font-bold text-black dark:text-white">{t.title}</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><CloseIcon/></button>
        </div>

        <div className="p-6 flex-grow">
          {error && <div className="bg-gray-100 border border-gray-300 text-gray-800 px-4 py-3 rounded relative mb-4 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200" role="alert">{error}</div>}

          {!loading && !result && renderContent()}
          
          {loading && (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-600 dark:border-gray-400"></div>
              <p className="mt-4 text-lg">Generating... please wait.</p>
            </div>
          )}

          {result && (
            <div className="mt-4">
              <h3 className="text-xl font-bold mb-2">Result</h3>
              {feature === Feature.ImageAnalysis ? (
                <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap p-4 bg-gray-200 dark:bg-gray-800 rounded-md">{result}</div>
              ) : (
                <img src={`data:image/png;base64,${result}`} alt="Generated result" className="rounded-lg shadow-lg w-full" />
              )}
               <button onClick={resetState} className="mt-6 w-full text-center rounded-md bg-gray-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600">
                Start Over
              </button>
            </div>
          )}
        </div>

        {!result && (
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 bg-white dark:bg-gray-900">
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center rounded-md bg-black px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                >
                    {loading ? 'Processing...' : t.button}
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default FeatureModal;