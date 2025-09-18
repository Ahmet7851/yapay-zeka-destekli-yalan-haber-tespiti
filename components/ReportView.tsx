import React, { useState, useEffect, useRef } from 'react';
import type { AnalysisRecord, AnalysisResult, FactCheckAnalysisResult } from '../types';
import { ResultDisplay } from './ResultDisplay';
import { StandardResultDisplay } from './StandardResultDisplay';
import { Header } from './Header';
import { Footer } from './Footer';
import { Feedback } from './Feedback';
import { SparklesIcon } from './icons/SparklesIcon';
import { analyzeSectionInDepthStream } from '../services/geminiService';
import { StreamingResult } from './StreamingResult';

interface ReportViewProps {
    record: AnalysisRecord;
    onBack: () => void;
    onFeedback: (recordId: string, feedback: 'correct' | 'incorrect') => void;
}

const escapeRegex = (str: string) => {
    if (!str) return '';
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const HighlightedText: React.FC<{
    text: string;
    indicators: string[];
    hoveredIndicator: string | null;
}> = ({ text, indicators, hoveredIndicator }) => {
    const validIndicators = indicators.filter(Boolean);

    if (!validIndicators || validIndicators.length === 0) {
        return <p className="text-gray-300 whitespace-pre-wrap">{text}</p>;
    }
    
    const regex = new RegExp(`(${validIndicators.map(escapeRegex).join('|')})`, 'gi');
    const parts = text.split(regex);

    return (
        <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
            {parts.map((part, index) => {
                if (!part) return null;
                const isIndicator = validIndicators.some(indicator => indicator.toLowerCase() === part.toLowerCase());
                if (isIndicator) {
                    const isHovered = hoveredIndicator && hoveredIndicator.toLowerCase() === part.toLowerCase();
                    return (
                        <mark 
                            key={index} 
                            className={`px-1 rounded-md transition-all duration-200 ${isHovered 
                                ? 'bg-yellow-400 text-black font-semibold' 
                                : 'bg-blue-500/20 text-blue-200'}`
                            }
                        >
                            {part}
                        </mark>
                    );
                }
                return <span key={index}>{part}</span>;
            })}
        </p>
    );
};

const getIndicatorsFromResult = (result: AnalysisResult): string[] => {
    if ('claims' in result) {
        return (result as FactCheckAnalysisResult).claims.map(c => c.claim);
    }
    return [];
};

interface InputDisplayProps {
    input: AnalysisRecord['input'],
    indicators: string[],
    hoveredIndicator: string | null,
    onTextSelect: (text: string, event: React.MouseEvent<HTMLDivElement>) => void,
    onClearSelection: () => void;
    isInteractive: boolean;
}

const InputDisplay: React.FC<InputDisplayProps> = ({ input, indicators, hoveredIndicator, onTextSelect, onClearSelection, isInteractive }) => {
    const { type, value, image } = input;
    
    const handleMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!isInteractive) return;
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && selection.toString().trim().length > 10) {
            const selectedText = selection.toString().trim();
            onTextSelect(selectedText, event);
        } else {
            onClearSelection();
        }
    };
    
    let content;
    switch(type) {
        case 'url':
            content = (
                <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline break-all">
                    {value}
                </a>
            );
            break;
        case 'image':
            const imageUrl = `data:${image?.mimeType};base64,${image?.data}`;
            content = (
                <div className="space-y-4">
                    <img src={imageUrl} alt="Analiz edilen görsel" className="max-w-full max-h-96 object-contain rounded-lg mx-auto" />
                    <div onMouseUp={handleMouseUp} style={{ cursor: isInteractive ? 'text' : 'default' }}>
                        <HighlightedText text={value} indicators={indicators} hoveredIndicator={hoveredIndicator} />
                    </div>
                </div>
            );
            break;
        case 'text':
        default:
            content = (
                <div onMouseUp={handleMouseUp} style={{ cursor: isInteractive ? 'text' : 'default' }}>
                    <HighlightedText text={value} indicators={indicators} hoveredIndicator={hoveredIndicator} />
                </div>
            );
            break;
    }

    return (
        <div className="bg-gray-800/20 border border-white/10 rounded-xl p-4 md:p-6">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Orijinal Girdi</h3>
            <div className="text-base">{content}</div>
        </div>
    );
}

export const ReportView: React.FC<ReportViewProps> = ({ record, onBack, onFeedback }) => {
    const [hoveredIndicator, setHoveredIndicator] = useState<string | null>(null);
    const [selectedText, setSelectedText] = useState<string | null>(null);
    const [popupPosition, setPopupPosition] = useState<{ top: number, left: number } | null>(null);
    const [isDeepDiveModalOpen, setIsDeepDiveModalOpen] = useState(false);
    const [deepDiveResult, setDeepDiveResult] = useState<string>('');
    const [isDeepDiveLoading, setIsDeepDiveLoading] = useState(false);

    const isFactCheckReport = record.input.analysisType === 'fact_check';
    const indicators = isFactCheckReport ? getIndicatorsFromResult(record.result) : [];
    const positioningParentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = () => {
             if (selectedText && !isDeepDiveModalOpen) {
                 setSelectedText(null);
                 setPopupPosition(null);
             }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [selectedText, isDeepDiveModalOpen]);

    const handleTextSelect = (text: string, event: React.MouseEvent<HTMLDivElement>) => {
        if (!positioningParentRef.current) return;
        const parentRect = positioningParentRef.current.getBoundingClientRect();
        
        setSelectedText(text);
        setPopupPosition({
            top: event.clientY - parentRect.top + window.scrollY + 10,
            left: event.clientX - parentRect.left + window.scrollX,
        });
    };
    
    const handleClearSelection = () => {
        setSelectedText(null);
        setPopupPosition(null);
    }

    const handleDeepDive = async () => {
        if (!selectedText) return;
        
        setIsDeepDiveModalOpen(true);
        setIsDeepDiveLoading(true);
        setDeepDiveResult('');
        setPopupPosition(null);

        try {
            await analyzeSectionInDepthStream(
                record.input.value,
                selectedText,
                (chunk) => {
                    setDeepDiveResult(prev => prev + chunk);
                }
            );
        } catch (error) {
            setDeepDiveResult("Derinlemesine analiz sırasında bir hata oluştu.");
        } finally {
            setIsDeepDiveLoading(false);
        }
    };
    
    const getAnalysisTitle = (type: AnalysisRecord['input']['analysisType']) => {
        switch (type) {
            case 'fact_check': return "Kanıt Odaklı Doğruluk Analizi Raporu";
            case 'bias': return "Taraflılık Analizi Raporu";
            case 'propaganda': return "Propaganda Tespiti Raporu";
            default: return "Analiz Raporu";
        }
    };

    return (
         <div className="flex flex-col min-h-screen text-gray-900 dark:text-gray-100 selection:bg-blue-500/20">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div>
                        <button 
                            onClick={onBack}
                            className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                        >
                            &larr; Yeni Analiz Yap
                        </button>
                        <h1 className="text-3xl font-bold text-gray-100 mt-2">{getAnalysisTitle(record.input.analysisType)}</h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Oluşturulma Tarihi: {new Date(record.timestamp).toLocaleString('tr-TR')}
                        </p>
                    </div>

                    <div className="relative" ref={positioningParentRef}>
                        <InputDisplay 
                            input={record.input} 
                            indicators={indicators}
                            hoveredIndicator={hoveredIndicator}
                            onTextSelect={handleTextSelect}
                            onClearSelection={handleClearSelection}
                            isInteractive={isFactCheckReport}
                        />
                        {selectedText && popupPosition && isFactCheckReport && (
                             <div 
                                className="absolute z-10 -translate-x-1/2 animate-fade-in-up"
                                style={{ top: popupPosition.top, left: popupPosition.left }}
                                onMouseDown={(e) => e.stopPropagation()}
                             >
                                <button onClick={handleDeepDive} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-all">
                                    <SparklesIcon />
                                    Derinlemesine İncele
                                </button>
                             </div>
                        )}
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8">
                        {isFactCheckReport ? (
                            <ResultDisplay result={record.result as FactCheckAnalysisResult} onHoverIndicator={setHoveredIndicator} />
                        ) : (
                            <StandardResultDisplay result={record.result} />
                        )}
                    </div>

                    <Feedback record={record} onFeedback={onFeedback} />

                </div>
            </main>
            <Footer />

            {isDeepDiveModalOpen && (
                 <div 
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setIsDeepDiveModalOpen(false)}
                 >
                    <div 
                        className="bg-gray-900 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6 border-b border-white/10">
                            <h2 className="text-xl font-bold text-gray-100 flex items-center gap-2"><SparklesIcon /> Derinlemesine Analiz</h2>
                            <p className="text-sm text-gray-400 mt-2 italic bg-white/5 p-3 rounded-md">
                                &ldquo;{selectedText}&rdquo;
                            </p>
                        </div>
                        <div className="overflow-y-auto flex-grow">
                             {isDeepDiveLoading ? (
                                <StreamingResult text={deepDiveResult} />
                             ) : (
                                <div className="p-6 text-gray-300 leading-relaxed whitespace-pre-wrap">{deepDiveResult}</div>
                             )}
                        </div>
                        <div className="p-4 border-t border-white/10 text-right">
                             <button 
                                onClick={() => setIsDeepDiveModalOpen(false)} 
                                className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Kapat
                            </button>
                        </div>
                    </div>
                 </div>
            )}
        </div>
    );
};