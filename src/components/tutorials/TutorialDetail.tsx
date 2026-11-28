import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Clock,
  Sparkles,
  Check,
  BookmarkCheck,
  ArrowRight,
  ZoomIn,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { Tutorial } from '../../types';
import { StepDiagram } from './StepDiagram';

interface TutorialDetailProps {
  tutorial: Tutorial;
  allTutorials: Tutorial[];
  onBack: () => void;
  onSelectTutorial: (t: Tutorial) => void;
  onExplorePatterns: () => void;
}

export const TutorialDetail: React.FC<TutorialDetailProps> = ({
  tutorial,
  allTutorials,
  onBack,
  onSelectTutorial,
  onExplorePatterns,
}) => {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string; alt: string } | null>(null);

  useEffect(() => {
    setCompletedSteps({});
    setFailedImages({});
    setLightboxImage(null);
  }, [tutorial.id]);

  useEffect(() => {
    if (!lightboxImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage]);

  const toggleStep = (num: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [num]: !prev[num],
    }));
  };

  const completedCount = tutorial.steps.filter((s) => completedSteps[s.stepNumber]).length;
  const otherTutorials = allTutorials.filter((t) => t.id !== tutorial.id).slice(0, 2);

  return (
    <div className="bg-[#FFF9F7] min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E8BFC5]/30">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#49343B] hover:text-[#A65F73] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> All Tutorials
          </button>
          <div className="flex items-center gap-2 text-xs text-[#6E535C]">
            <Clock className="w-3.5 h-3.5 text-[#A65F73]" />
            <span>{tutorial.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{tutorial.difficulty}</span>
          </div>
        </div>

        {/* Header Block */}
        <div className="mb-10 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs tracking-wider font-semibold text-[#A65F73]">
            <span>{tutorial.subcategory}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#6E535C] font-medium tabular-nums">
              {tutorial.steps.length} Illustrated Steps
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#49343B] leading-tight max-w-2xl mx-auto [text-wrap:balance]">
            {tutorial.title}
          </h1>
          <p className="text-base text-[#6E535C] leading-relaxed max-w-xl mx-auto">
            {tutorial.description}
          </p>
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden border border-[#E8BFC5]/50 bg-white shadow-xs aspect-16/9 mb-10">
          {!failedImages['hero'] ? (
            <img
              src={tutorial.image}
              alt={tutorial.title}
              referrerPolicy="no-referrer"
              onError={() => setFailedImages((prev) => ({ ...prev, hero: true }))}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#FAF7F2] flex flex-col items-center justify-center gap-2 text-[#8E747E] p-6">
              <ImageIcon className="w-8 h-8 text-[#C98796]" />
              <span className="font-serif text-sm text-[#49343B]">{tutorial.title}</span>
            </div>
          )}
        </div>

        {/* Tools & Key Tips Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Tools Needed */}
          <div className="bg-white rounded-2xl border border-[#E8BFC5]/40 p-6 shadow-xs">
            <h3 className="font-serif text-lg font-semibold text-[#49343B] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A65F73]" /> Tools &amp; Materials
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#6E535C]">
              {tutorial.toolsNeeded.map((tool, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A65F73] mt-2 shrink-0" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro Tips */}
          <div className="bg-[#F8E7E9]/70 rounded-2xl border border-[#E8BFC5]/40 p-6 shadow-xs">
            <h3 className="font-serif text-lg font-semibold text-[#49343B] mb-3 flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-[#A65F73]" /> Masterclass Pro Tips
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#49343B]">
              {tutorial.keyTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#A65F73] mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Step-by-Step Breakdown with Pictures */}
        <div className="space-y-8 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#E8BFC5]/30">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#49343B]">
                Step-by-Step Photo Guide
              </h2>
              <p className="text-xs sm:text-sm text-[#6E535C] mt-1">
                Follow each illustrated step in order. Click any photo to enlarge or check off steps as you crochet.
              </p>
            </div>
            <span className="text-xs font-medium text-[#587261] tabular-nums shrink-0">
              {completedCount} of {tutorial.steps.length} steps completed
            </span>
          </div>

          <div className="space-y-6">
            {tutorial.steps.map((st) => {
              const isChecked = !!completedSteps[st.stepNumber];
              const stepImgKey = `step-${st.stepNumber}`;
              const hasPhoto = !!st.image && !failedImages[stepImgKey];
              const hasVisual = hasPhoto || !!st.diagramId;

              return (
                <article
                  key={st.stepNumber}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isChecked
                      ? 'bg-[#F8E7E9]/35 border-[#A65F73]/40'
                      : 'bg-white border-[#E8BFC5]/45 shadow-xs'
                  }`}
                >
                  <div className={`grid grid-cols-1 ${hasVisual ? 'md:grid-cols-12' : ''} gap-0`}>
                    {/* Visual Media Column */}
                    {hasVisual && (
                      <div className="md:col-span-5 bg-[#FAF7F2] border-b md:border-b-0 md:border-r border-[#E8BFC5]/35 flex flex-col">
                        {hasPhoto && st.image ? (
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxImage({
                                src: st.image!,
                                caption: st.imageCaption || `Step ${st.stepNumber}: ${st.title}`,
                                alt: `Step ${st.stepNumber} — ${st.title}`,
                              })
                            }
                            aria-label={`Enlarge photo for Step ${st.stepNumber}: ${st.title}`}
                            className="group relative w-full aspect-4/3 overflow-hidden bg-[#FAF7F2] cursor-zoom-in block text-left"
                          >
                            <img
                              src={st.image}
                              alt={`Step ${st.stepNumber} — ${st.title}`}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [stepImgKey]: true }))
                              }
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#49343B]/80 text-white text-[11px] font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                              <ZoomIn className="w-3 h-3" /> Zoom
                            </span>
                          </button>
                        ) : st.diagramId ? (
                          <div className="w-full aspect-4/3 overflow-hidden">
                            <StepDiagram
                              diagramId={st.diagramId}
                              caption={st.imageCaption || st.title}
                            />
                          </div>
                        ) : null}

                        {st.imageCaption && (
                          <p className="px-4 py-2.5 text-[11px] text-[#6E535C] leading-snug border-t border-[#E8BFC5]/25 bg-[#FAF7F2]">
                            <span className="font-semibold text-[#A65F73] tabular-nums">
                              Step {st.stepNumber} Visual:
                            </span>{' '}
                            {st.imageCaption}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Instruction Column */}
                    <div
                      className={`${hasVisual ? 'md:col-span-7' : ''} p-6 flex flex-col justify-between gap-4`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-xs font-semibold text-[#A65F73] tabular-nums block">
                              Step {String(st.stepNumber).padStart(2, '0')}
                            </span>
                            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#49343B] leading-snug">
                              {st.title}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleStep(st.stepNumber)}
                            aria-label={isChecked ? `Mark step ${st.stepNumber} incomplete` : `Mark step ${st.stepNumber} complete`}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${
                              isChecked
                                ? 'bg-[#587261] text-white'
                                : 'bg-[#F8E7E9] text-[#A65F73] hover:bg-[#E8BFC5]/60'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{isChecked ? 'Done' : 'Check off'}</span>
                          </button>
                        </div>

                        <p className="text-sm text-[#6E535C] leading-relaxed">
                          {st.description}
                        </p>
                      </div>

                      {st.tip && (
                        <div className="p-3.5 bg-[#FFF9F7] rounded-xl border border-[#E8BFC5]/35 text-xs text-[#49343B] flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#A65F73]" />
                          <span>
                            <strong className="text-[#A65F73]">Maker Tip:</strong> {st.tip}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Practice Pattern CTA */}
        <div className="bg-[#F8E7E9] rounded-2xl border border-[#E8BFC5] p-8 text-center space-y-4 mb-16">
          <h3 className="font-serif text-2xl font-semibold text-[#49343B]">
            Ready to Practice What You Learned?
          </h3>
          <p className="text-sm text-[#6E535C] max-w-lg mx-auto">
            Put your new technique straight to use with our collection of beginner and intermediate friendly free patterns.
          </p>
          <button
            onClick={onExplorePatterns}
            className="py-3 px-6 bg-[#A65F73] hover:bg-[#87495B] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center gap-2 shadow-xs cursor-pointer"
          >
            Explore Free Patterns <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Other Recommended Tutorials */}
        {otherTutorials.length > 0 && (
          <div className="pt-8 border-t border-[#E8BFC5]/30">
            <h3 className="font-serif text-xl font-semibold text-[#49343B] mb-6">
              More Recommended Guides
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherTutorials.map((ot) => (
                <div
                  key={ot.id}
                  onClick={() => onSelectTutorial(ot)}
                  className="bg-white rounded-xl border border-[#E8BFC5]/40 p-4 hover:border-[#A65F73] cursor-pointer transition-all flex items-center gap-4 group"
                >
                  <img
                    src={ot.image}
                    alt={ot.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] text-[#A65F73] font-medium block truncate">
                      {ot.subcategory}
                    </span>
                    <h5 className="font-serif text-sm font-semibold text-[#49343B] group-hover:text-[#A65F73] transition-colors truncate">
                      {ot.title}
                    </h5>
                    <span className="text-xs text-[#8E747E]">{ot.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Step Photo Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          className="fixed inset-0 z-50 bg-[#3E2F35]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E8BFC5]/40"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close enlarged photo"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#49343B]/85 hover:bg-[#49343B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#FAF7F2] max-h-[75vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-white border-t border-[#E8BFC5]/30 text-xs sm:text-sm text-[#49343B]">
              {lightboxImage.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
