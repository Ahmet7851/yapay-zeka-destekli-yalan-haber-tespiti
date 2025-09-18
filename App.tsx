import React, { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { AnalysisForm } from './components/AnalysisForm';
import { Footer } from './components/Footer';
import { AnalysisHistory } from './components/AnalysisHistory';
import { ReportView } from './components/ReportView';
import { NotFound } from './components/NotFound';
import { StreamingResult } from './components/StreamingResult';
import { analyzeContentStream } from './services/geminiService';
import { useLocalStorage } from './hooks/useLocalStorage';
import { submitFeedback } from './services/feedbackService';
import type { AnalysisRecord, AnalysisInput, AnalysisType } from './types';

type ActiveTab = 'text' | 'url' | 'image';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('text');
    const [analysisType, setAnalysisType] = useState<AnalysisType>('fact_check');
    const [checkForVisualAuthenticity, setCheckForVisualAuthenticity] = useState<boolean>(false);
    const [newsText, setNewsText] = useState<string>('');
    const [url, setUrl] = useState<string>('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const [imageMimeType, setImageMimeType] = useState<string | null>(null);
    
    const [history, setHistory] = useLocalStorage<AnalysisRecord[]>('analysisHistory', []);
    
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [streamingText, setStreamingText] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const [viewingReportId, setViewingReportId] = useState<string | null>(null);

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            const match = hash.match(/^#\/rapor\/([a-zA-Z0-9-]+)$/);
            if (match) {
                setViewingReportId(match[1]);
            } else {
                setViewingReportId(null);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Initial check on load

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);


    const handleAnalyze = useCallback(async () => {
        let inputData: Omit<AnalysisInput, 'analysisType'>;

        switch(activeTab) {
            case 'url':
                if (!url.trim()) {
                    setError('Lütfen analiz edilecek bir URL girin.');
                    return;
                }
                inputData = { type: 'url', value: url.trim() };
                break;
            case 'image':
                 if (!newsText.trim() || !imageBase64 || !imageMimeType) {
                    setError('Lütfen analiz edilecek bir haber metni ve bir görsel sağlayın.');
                    return;
                }
                inputData = { 
                    type: 'image', 
                    value: newsText.trim(),
                    checkForAuthenticity: checkForVisualAuthenticity,
                    image: { data: imageBase64, mimeType: imageMimeType, fileName: imageFile?.name || 'image.png' }
                };
                break;
            case 'text':
            default:
                 if (!newsText.trim()) {
                    setError('Lütfen analiz edilecek bir haber metni girin.');
                    return;
                }
                inputData = { type: 'text', value: newsText.trim() };
                break;
        }

        const fullInput: AnalysisInput = { ...inputData, analysisType };

        setIsLoading(true);
        setStreamingText('');
        setError(null);
        
        try {
            const onChunk = (chunk: string) => {
                setStreamingText(prev => prev + chunk);
            };

            const result = await analyzeContentStream(fullInput, onChunk);
            
            const newRecord: AnalysisRecord = {
                id: uuidv4(),
                timestamp: new Date().toISOString(),
                input: fullInput,
                result: result,
            };
            setHistory([newRecord, ...history]);
            window.location.hash = `#/rapor/${newRecord.id}`;

        } catch (err) {
            console.error(err);
            setError('Analiz sırasında bir hata oluştu. Lütfen girdinizi kontrol edip tekrar deneyin.');
        } finally {
            setIsLoading(false);
            setStreamingText('');
        }
    }, [activeTab, analysisType, checkForVisualAuthenticity, newsText, url, imageBase64, imageMimeType, imageFile, history, setHistory]);

    const handleClear = () => {
        setNewsText('');
        setUrl('');
        setImageFile(null);
        setImageBase64(null);
        setImageMimeType(null);
        setError(null);
        setIsLoading(false);
        setStreamingText('');
        setCheckForVisualAuthenticity(false);
    };

    const handleBackToMain = () => {
        window.location.hash = '';
    }

    const handleClearHistory = () => {
        setHistory([]);
        handleBackToMain(); // If viewing a report, return to main page
    };

    const handleDeleteItem = (idToDelete: string) => {
        setHistory(history.filter(item => item.id !== idToDelete));
        // If the deleted item was being viewed, go back to the main page
        if (viewingReportId === idToDelete) {
            handleBackToMain();
        }
    };

    const handleFeedback = (recordId: string, feedback: 'correct' | 'incorrect') => {
        const updatedHistory = history.map(item => {
            if (item.id === recordId) {
                const updatedItem: AnalysisRecord = { ...item, feedback };
                return updatedItem;
            }
            return item;
        });
        setHistory(updatedHistory);

        const record = history.find(item => item.id === recordId);
        if (record) {
             const updatedRecordWithFeedback = { ...record, feedback };
            submitFeedback(updatedRecordWithFeedback, feedback);
        }
    };
    
    const isAnalyzeDisabled = 
        (activeTab === 'text' && !newsText.trim()) || 
        (activeTab === 'url' && !url.trim()) ||
        (activeTab === 'image' && (!newsText.trim() || !imageFile));


    if (viewingReportId) {
        const record = history.find(item => item.id === viewingReportId);
        if (record) {
            return <ReportView record={record} onBack={handleBackToMain} onFeedback={handleFeedback} />;
        } else {
            return <NotFound onBack={handleBackToMain} />;
        }
    }

    return (
        <div className="flex flex-col min-h-screen text-gray-900 dark:text-gray-100 selection:bg-blue-500/20">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
                 <>
                    <Hero />
                    <div className="max-w-3xl mx-auto">
                        <div className="bg-white/5 dark:bg-gray-800/20 backdrop-blur-xl rounded-2xl shadow-2xl shadow-blue-500/5 border border-white/10 overflow-hidden">
                           <div className="p-6 md:p-8">
                               <AnalysisForm
                                    activeTab={activeTab}
                                    setActiveTab={setActiveTab}
                                    analysisType={analysisType}
                                    setAnalysisType={setAnalysisType}
                                    checkForVisualAuthenticity={checkForVisualAuthenticity}
                                    setCheckForVisualAuthenticity={setCheckForVisualAuthenticity}
                                    newsText={newsText}
                                    setNewsText={setNewsText}
                                    url={url}
                                    setUrl={setUrl}
                                    imageFile={imageFile}
                                    setImageFile={setImageFile}
                                    setImageBase64={setImageBase64}
                                    setImageMimeType={setImageMimeType}
                                    onAnalyze={handleAnalyze}
                                    onClear={handleClear}
                                    isLoading={isLoading}
                                    isAnalyzeDisabled={isAnalyzeDisabled}
                               />
                           </div>
                            
                            {error && !isLoading && (
                                <div className="p-4 md:p-6 bg-red-900/30 border-t border-red-500/20">
                                    <div className="text-red-300">
                                        <p className="font-bold">Bir Hata Oluştu</p>
                                        <p className="text-sm">{error}</p>
                                    </div>
                                </div>
                            )}

                            {isLoading && <StreamingResult text={streamingText} />}
                        </div>
                    </div>

                    <AnalysisHistory 
                        history={history} 
                        onClearHistory={handleClearHistory}
                        onDeleteItem={handleDeleteItem}
                    />
                    
                    <HowItWorks />
                </>
            </main>
            <Footer />
        </div>
    );
};

export default App;