import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Loader2, Image as ImageIcon, ShoppingBag, Snail, Flame, Compass, Scale, Info, CheckCircle, HelpCircle } from "lucide-react";
import { CustomDishResponse, MenuItem } from "../types";

interface AiStudioProps {
  onAddCustomToCart: (customItem: MenuItem) => void;
}

export default function AiStudio({ onAddCustomToCart }: AiStudioProps) {
  // Input fields
  const [description, setDescription] = useState("");
  const [flavor, setFlavor] = useState("Balanced");
  const [course, setCourse] = useState("Main Course");
  const [dietary, setDietary] = useState("None");
  const [style, setStyle] = useState("Modern Gastronomy");
  
  // Image config
  const [model, setModel] = useState("gemini-3-pro-image-preview");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [imageSize, setImageSize] = useState("1K");

  // State managers
  const [loadingDish, setLoadingDish] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const [generatedDish, setGeneratedDish] = useState<CustomDishResponse | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cartSuccess, setCartSuccess] = useState(false);

  // Trigger: Generate Dish (First Step)
  const handleGenerateDish = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingDish(true);
    setError(null);
    setGeneratedDish(null);
    setGeneratedImage(null);
    setCartSuccess(false);

    try {
      const response = await fetch("/api/gemini/generate-dish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, flavor, course, dietary, style }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || errData.error || "Server failed to orchestrate AI dish.");
      }

      const data = await response.json();
      setGeneratedDish(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected culinary error occurred. Please try again.");
    } finally {
      setLoadingDish(false);
    }
  };

  // Trigger: Generate Food Photography (Second Step)
  const handleGenerateImage = async () => {
    if (!generatedDish) return;
    setLoadingImage(true);
    setError(null);

    const imagePrompt = `Bespoke plating of "${generatedDish.name}". ${generatedDish.description}. Ingredients: ${generatedDish.ingredients.join(", ")}. Placed on high-end luxury ceramic plate, warm lighting, michelin-star background.`;

    try {
      const response = await fetch("/api/gemini/generate-dish-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: imagePrompt,
          model,
          aspectRatio,
          imageSize,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || errData.error || "Failed to generate AI image.");
      }

      const data = await response.json();
      setGeneratedImage(data.imageUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Could not generate culinary image. Please verify your internet connection.");
    } finally {
      setLoadingImage(false);
    }
  };

  const handleAddToCart = () => {
    if (!generatedDish) return;

    // Convert custom dish response to a MenuItem format
    const customMenuItem: MenuItem = {
      id: "custom-" + Date.now(),
      name: generatedDish.name,
      description: generatedDish.description,
      price: generatedDish.price || 35.00,
      category: "main", // treat as main course
      image: generatedImage || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
      rating: 5.0,
      calories: generatedDish.nutrition?.calories || 600,
      dietary: generatedDish.dietaryBadges as any,
    };

    onAddCustomToCart(customMenuItem);
    setCartSuccess(true);
    setTimeout(() => setCartSuccess(false), 3000);
  };

  const flavorOptions = ["Balanced", "Rich & Creamy", "Spicy & Citrusy", "Smoky & Roasted", "Mild & Herbaceous", "Earthy & Savory", "Sweet & Tangy"];
  const styleOptions = ["Modern Gastronomy", "Molecular Gastronomy", "French Rustic", "Traditional East-Asian", "Mediterranean Fusion", "Heirloom Classical"];
  const courseOptions = ["Starters", "Main Course", "Desserts", "Signature Mocktails"];
  const dietOptions = ["None", "Vegan", "Vegetarian", "Gluten-Free", "Keto", "Dairy-Free"];
  
  const modelOptions = [
    { value: "gemini-3-pro-image-preview", name: "Gemini 3 Pro Image (Studio Quality)" },
    { value: "gemini-3.1-flash-image", name: "Gemini 3.1 Flash Image (Speedy High-Res)" }
  ];
  const aspectRatios = ["1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9", "21:9"];
  const sizes = [
    { value: "1K", label: "1K Quality (Balanced)" },
    { value: "2K", label: "2K Quality (Sharp Ultra-Res)" },
    { value: "4K", label: "4K Studio Master (Extreme Precision)" },
  ];

  return (
    <section id="ai-studio" className="py-24 bg-neutral-900 text-white relative overflow-hidden border-t border-b border-gold-950/40">
      {/* Decorative stars / bubbles */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-xs uppercase tracking-widest font-mono font-medium mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Gastronomy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white mb-4">
            AI Culinary <span className="gold-gradient-text font-serif">Studio</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light max-w-2xl mx-auto">
            Co-create a masterwork plate alongside Taste Haven's virtual chef. Provide flavor profiles, styles, and dietary restrictions—our Gemini engine will formulate and render your custom meal.
          </p>
        </div>

        {/* Master Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Configurator Form Panel */}
          <div className="lg:col-span-5 bg-neutral-950/60 p-6 sm:p-8 rounded-2xl border border-neutral-850/80 backdrop-blur-md">
            <h3 className="text-xl font-serif font-semibold mb-6 flex items-center gap-2 text-gold-400">
              <Compass className="h-5 w-5" />
              <span>Dish Design Suite</span>
            </h3>

            <form onSubmit={handleGenerateDish} className="space-y-6">
              {/* Prompt Box */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                  Describe your dream plate
                </label>
                <textarea
                  id="ai-prompt-desc"
                  rows={3}
                  maxLength={250}
                  required
                  placeholder="e.g., A dry-aged ribeye steak with a sweet glazed blackberry balsamic reduction, micro-herbs, and potato medallions..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-neutral-900 border border-neutral-850 rounded-xl text-sm placeholder-neutral-600 focus:outline-none focus:border-gold-500 text-white resize-none"
                />
                <span className="text-[10px] text-neutral-500 flex justify-end mt-1 font-mono">{description.length}/250 chars</span>
              </div>

              {/* Course & Style Selector Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Course</label>
                  <select
                    id="ai-select-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500"
                  >
                    {courseOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Style</label>
                  <select
                    id="ai-select-style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500"
                  >
                    {styleOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>

              {/* Flavor Profile & Dietary Constraints Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Primary Flavor</label>
                  <select
                    id="ai-select-flavor"
                    value={flavor}
                    onChange={(e) => setFlavor(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500"
                  >
                    {flavorOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Dietary</label>
                  <select
                    id="ai-select-dietary"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-sm text-white focus:outline-none focus:border-gold-500"
                  >
                    {dietOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>

              {/* Image Generation Config */}
              <div className="pt-4 border-t border-neutral-850 space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">Image Rendering Parameters</span>
                
                {/* Model selector */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5">Image Generator Model</label>
                  <select
                    id="ai-select-model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3 py-2.5 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                  >
                    {modelOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.name}</option>)}
                  </select>
                </div>

                {/* Aspect Ratio Selector & Quality Size */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5">Aspect Ratio</label>
                    <select
                      id="ai-select-ratio"
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                    >
                      {aspectRatios.map(ratio => <option key={ratio} value={ratio}>{ratio}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5">Quality Size</label>
                    <select
                      id="ai-select-size"
                      value={imageSize}
                      onChange={(e) => setImageSize(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-xl text-xs text-white focus:outline-none focus:border-gold-500"
                    >
                      {sizes.map(sz => <option key={sz.value} value={sz.value}>{sz.label}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <button
                id="ai-generate-dish-btn"
                type="submit"
                disabled={loadingDish || loadingImage}
                className="w-full py-4 bg-gold-500 hover:bg-gold-600 disabled:bg-neutral-850 disabled:text-neutral-500 text-neutral-950 font-semibold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none cursor-pointer"
              >
                {loadingDish ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Orchestrating Recipe...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>Assemble Plate Recipe</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Visualization & Output Panel */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Error banner */}
            {error && (
              <div className="p-4 bg-red-900/30 border border-red-500/20 rounded-xl text-red-200 text-sm flex items-start gap-2">
                <Info className="h-5 w-5 shrink-0 text-red-400" />
                <p>{error}</p>
              </div>
            )}

            {/* Empty Slate or Active Output */}
            <AnimatePresence mode="wait">
              {!generatedDish && !loadingDish ? (
                <motion.div
                  key="empty-slate"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-96 rounded-2xl border-2 border-dashed border-neutral-800 bg-neutral-950/20 flex flex-col items-center justify-center text-center p-8"
                >
                  <div className="p-4 bg-neutral-850 rounded-full text-gold-500 mb-4 animate-bounce">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <h4 className="text-lg font-serif font-medium text-neutral-200 mb-1">Awaiting Culinary Sparks</h4>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    Configure your dream dinner on the left pane and press "Assemble Plate Recipe" to invoke our Gemini gourmet intelligence.
                  </p>
                </motion.div>
              ) : loadingDish ? (
                <motion.div
                  key="loading-slate"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-96 rounded-2xl bg-neutral-950/40 border border-neutral-850 flex flex-col items-center justify-center text-center p-8"
                >
                  <Loader2 className="h-10 w-10 text-gold-500 animate-spin mb-4" />
                  <h4 className="text-lg font-serif font-medium text-neutral-200 mb-1">Invoking Gemini Cuisine Engine</h4>
                  <p className="text-xs text-neutral-500 max-w-xs">
                    Formulating flavor scales, sourcing ideal ingredients, and balancing plating geometry...
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="output-slate"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-neutral-950/80 rounded-2xl border border-neutral-850 overflow-hidden shadow-2xl flex flex-col"
                >
                  {/* Top Bar with Generated Name & Badges */}
                  <div className="p-6 sm:p-8 border-b border-neutral-850">
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {generatedDish?.dietaryBadges.map(badge => (
                        <span key={badge} className="text-[10px] font-mono tracking-wide px-2 py-0.5 bg-neutral-900 border border-neutral-800 text-gold-500 rounded-md">
                          {badge}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2 leading-tight">
                      {generatedDish?.name}
                    </h3>

                    <p className="text-sm font-light text-neutral-300 leading-relaxed italic">
                      "{generatedDish?.description}"
                    </p>
                  </div>

                  {/* Body Info Sections */}
                  <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-neutral-850">
                    {/* Ingredients & Tasting */}
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-2">Bespoke Ingredients</span>
                        <ul className="text-xs text-neutral-300 font-light space-y-1.5 list-disc list-inside">
                          {generatedDish?.ingredients.map((ing, i) => (
                            <li key={i}>{ing}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-1">Chef's Tasting Notes</span>
                        <p className="text-xs text-neutral-300 font-light leading-relaxed">{generatedDish?.chefNotes}</p>
                      </div>
                    </div>

                    {/* Nutrition & Beverages */}
                    <div className="space-y-6">
                      {/* Nutrition Blocks */}
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mb-2">Nutritional Summary</span>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          <div className="bg-neutral-900 p-2 rounded-lg border border-neutral-850">
                            <span className="block text-xs text-neutral-400 font-mono">Cal</span>
                            <span className="text-sm font-bold font-serif text-white">{generatedDish?.nutrition?.calories}</span>
                          </div>
                          <div className="bg-neutral-900 p-2 rounded-lg border border-neutral-850">
                            <span className="block text-xs text-neutral-400 font-mono">Prot</span>
                            <span className="text-sm font-bold font-serif text-white">{generatedDish?.nutrition?.protein}</span>
                          </div>
                          <div className="bg-neutral-900 p-2 rounded-lg border border-neutral-850">
                            <span className="block text-xs text-neutral-400 font-mono">Carbs</span>
                            <span className="text-sm font-bold font-serif text-white">{generatedDish?.nutrition?.carbs}</span>
                          </div>
                          <div className="bg-neutral-900 p-2 rounded-lg border border-neutral-850">
                            <span className="block text-xs text-neutral-400 font-mono">Fat</span>
                            <span className="text-sm font-bold font-serif text-white">{generatedDish?.nutrition?.fat}</span>
                          </div>
                        </div>
                      </div>

                      {/* Beverage */}
                      <div className="p-3 bg-neutral-900 border border-neutral-850 rounded-xl">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">Premium Beverage Pairing</span>
                        <p className="text-xs text-gold-400 font-serif italic">{generatedDish?.beveragePairing}</p>
                      </div>

                      {/* Price Block */}
                      <div className="flex justify-between items-center bg-gold-500/10 border border-gold-500/20 p-4 rounded-xl">
                        <div>
                          <span className="text-[10px] text-neutral-400 font-mono uppercase block">Estimated Price</span>
                          <span className="text-2xl font-serif font-bold text-gold-400">${generatedDish?.price?.toFixed(2)}</span>
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500 max-w-[120px] text-right">Includes custom tableside service.</span>
                      </div>
                    </div>
                  </div>

                  {/* Image Generation Studio Drawer (Lower part of output) */}
                  <div className="p-6 sm:p-8 bg-neutral-950/40 flex flex-col md:flex-row items-center gap-6">
                    {/* Left: Image Canvas Frame */}
                    <div className="w-full md:w-44 aspect-square bg-neutral-900 rounded-xl border border-neutral-850 overflow-hidden relative shrink-0 flex items-center justify-center">
                      {generatedImage ? (
                        <img src={generatedImage} alt="AI Gourmet Generation" className="w-full h-full object-cover" />
                      ) : loadingImage ? (
                        <div className="text-center p-4">
                          <Loader2 className="h-6 w-6 animate-spin text-gold-500 mx-auto mb-2" />
                          <p className="text-[10px] text-neutral-500 font-mono">Rendering Studio Plate...</p>
                        </div>
                      ) : (
                        <div className="text-center p-4 text-neutral-600">
                          <ImageIcon className="h-8 w-8 mx-auto mb-1 opacity-40" />
                          <p className="text-[9px] font-mono">No Image Rendered</p>
                        </div>
                      )}
                    </div>

                    {/* Right: Triggers */}
                    <div className="flex-grow space-y-4 text-center md:text-left">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-gold-500 block font-semibold mb-1">Gourmet Photo Visualizer</span>
                        <p className="text-xs text-neutral-400 font-light leading-normal">
                          Initiate a high-quality camera rendering of this custom-designed dish using the specified model, size, and aspect ratios.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          id="ai-render-img-btn"
                          onClick={handleGenerateImage}
                          disabled={loadingImage}
                          className="px-5 py-2.5 bg-neutral-900 border border-neutral-800 hover:border-gold-500 text-xs text-white hover:text-gold-400 font-medium rounded-xl transition-all flex items-center gap-1.5 focus:outline-none cursor-pointer"
                        >
                          {loadingImage ? (
                            <>
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              <span>Rendering {imageSize}...</span>
                            </>
                          ) : (
                            <>
                              <ImageIcon className="h-3.5 w-3.5" />
                              <span>Render Meal Photo ({imageSize})</span>
                            </>
                          )}
                        </button>

                        <button
                          id="ai-add-custom-btn"
                          onClick={handleAddToCart}
                          disabled={loadingImage}
                          className={`px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all focus:outline-none cursor-pointer ${
                            cartSuccess
                              ? "bg-green-600 text-white"
                              : "bg-gold-500 text-neutral-950 hover:bg-gold-600 shadow-lg shadow-gold-500/10"
                          }`}
                        >
                          {cartSuccess ? (
                            <>
                              <CheckCircle className="h-3.5 w-3.5" />
                              <span>Added to Cart!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="h-3.5 w-3.5" />
                              <span>Add Plate to Order</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
