import React, { useState } from 'react';
import { generateCampaignImage } from '../services/geminiService';
import { Loader2, Download, RefreshCw, Zap } from 'lucide-react';

const ConceptLab: React.FC = () => {
  const [prompt, setPrompt] = useState("A futuristic hooded figure in a dark neon city, wearing oversized tactical streetwear.");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateCampaignImage(prompt);
      if (result) {
        setGeneratedImage(result);
      } else {
        setError("Generation failed. The system could not visualize your request.");
      }
    } catch (err) {
      setError("System overload. Please try again later.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
      {/* Controls */}
      <div className="w-full md:w-1/3 flex flex-col space-y-8">
        <div>
          <h2 className="text-4xl font-display font-bold text-white mb-2 flex items-center">
            <Zap className="mr-3 text-fly-accent" />
            CONCEPT LAB
          </h2>
          <p className="text-zinc-500">
            Utilize our neural engine to generate custom campaign imagery. 
            Define the look. We render the reality.
          </p>
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest">
            Prompt Directive
          </label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-white p-4 h-40 focus:outline-none focus:border-fly-accent transition-colors font-mono text-sm"
            placeholder="Describe the scene..."
          />
          <div className="flex gap-2">
            <button
               onClick={() => setPrompt("Gritty high-contrast portrait of a model wearing a heavy oversized black hoodie, shadows, red laser light rim light.")}
               className="text-xs text-zinc-500 hover:text-white underline cursor-pointer"
            >
              Preset: Noir
            </button>
            <button
               onClick={() => setPrompt("Cyberpunk streetwear fashion shoot, wide angle, wet pavement, neon reflections, metallic texture jacket.")}
               className="text-xs text-zinc-500 hover:text-white underline cursor-pointer"
            >
              Preset: Cyber
            </button>
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`w-full py-4 font-bold tracking-widest flex items-center justify-center transition-all
            ${isGenerating 
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
              : 'bg-fly-accent text-white hover:bg-red-700 hover:shadow-[0_0_20px_rgba(225,29,72,0.5)]'
            }`}
        >
          {isGenerating ? (
            <>
              <Loader2 className="animate-spin mr-2" /> PROCESSING...
            </>
          ) : (
            'INITIATE GENERATION'
          )}
        </button>

        {error && (
          <div className="p-4 border border-red-900 bg-red-900/10 text-red-500 text-sm font-mono">
            ERROR: {error}
          </div>
        )}
      </div>

      {/* Output Display */}
      <div className="w-full md:w-2/3 h-[600px] bg-black border border-zinc-800 relative flex items-center justify-center overflow-hidden group">
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        {generatedImage ? (
          <>
            <img 
              src={generatedImage} 
              alt="Generated Concept" 
              className="w-full h-full object-contain animate-in fade-in duration-700"
            />
            <div className="absolute bottom-6 right-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <a 
                href={generatedImage} 
                download="flyshit_concept.png"
                className="p-3 bg-white text-black hover:bg-fly-accent hover:text-white transition-colors"
              >
                <Download size={20} />
              </a>
              <button 
                onClick={handleGenerate}
                className="p-3 bg-zinc-800 text-white hover:bg-zinc-700 transition-colors"
              >
                <RefreshCw size={20} />
              </button>
            </div>
          </>
        ) : (
            <div className="text-zinc-600 font-mono text-center">
              <div className="mb-4 text-4xl opacity-20">WAITING FOR INPUT</div>
              <p className="text-xs tracking-widest">AWAITING NEURAL LINK...</p>
            </div>
        )}

        {/* Loading Overlay */}
        {isGenerating && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
            <div className="w-64 h-1 bg-zinc-800 mb-4 overflow-hidden">
               <div className="h-full bg-fly-accent animate-pulse-fast w-1/2"></div>
            </div>
            <p className="font-mono text-fly-accent animate-pulse">RENDERING TEXTURES...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConceptLab;
