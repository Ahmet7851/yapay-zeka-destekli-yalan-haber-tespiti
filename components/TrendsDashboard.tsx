import React, { useState, useEffect } from 'react';
import { getTrendingTopics } from '../services/trendsService';
import type { TrendTopic } from '../types';
import { Loader } from './Loader';
import { TrendingUpIcon } from './icons/TrendingUpIcon';

const timeAgo = (timestamp: string): string => {
    if (!timestamp) {
        return 'Bilinmiyor';
    }
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds} saniye önce`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} dakika önce`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} gün önce`;
};

const DistributionBar: React.FC<{ distribution: TrendTopic['distribution'], total: number }> = ({ distribution, total }) => {
    const { yalan, gercek, belirsiz } = distribution;

    const yalanPercent = total > 0 ? (yalan / total) * 100 : 0;
    const gercekPercent = total > 0 ? (gercek / total) * 100 : 0;
    const belirsizPercent = total > 0 ? (belirsiz / total) * 100 : 0;

    return (
        <div className="w-full flex h-2 rounded-full overflow-hidden bg-gray-700 mt-2">
            <div className="bg-red-500" style={{ width: `${yalanPercent}%` }} title={`Yalan: ${yalan}`}></div>
            <div className="bg-green-500" style={{ width: `${gercekPercent}%` }} title={`Gerçek: ${gercek}`}></div>
            <div className="bg-yellow-500" style={{ width: `${belirsizPercent}%` }} title={`Belirsiz: ${belirsiz}`}></div>
        </div>
    );
};

export const TrendsDashboard: React.FC = () => {
    const [trends, setTrends] = useState<TrendTopic[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTrends = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const data = await getTrendingTopics();
                setTrends(data);
            } catch (err) {
                setError('Trend verileri yüklenirken bir hata oluştu. Lütfen Supabase yapılandırmanızı ve veritabanı tablonuzun varlığını kontrol edin.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTrends();
    }, []);

    if (isLoading) {
        return <Loader />;
    }

    if (error) {
        return (
            <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg max-w-2xl mx-auto">
                <h3 className="font-bold text-red-300">Bağlantı Hatası</h3>
                <p className="text-red-400/80 text-sm mt-2">{error}</p>
            </div>
        );
    }
    
     if (trends.length === 0) {
        return (
            <div className="text-center p-8 bg-gray-800/20 border border-white/10 rounded-lg max-w-2xl mx-auto">
                <h3 className="font-bold text-gray-300">Trend Verisi Bulunamadı</h3>
                <p className="text-gray-400 text-sm mt-2">
                    Görünüşe göre veritabanında henüz bir trend verisi yok.
                    <br />
                    Lütfen Supabase projenizdeki 'trends' tablosuna veri eklediğinizden emin olun.
                </p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 flex items-center justify-center gap-3">
                    <TrendingUpIcon />
                    Gündemdeki Trendler
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                    Gündemdeki sıcak konular hakkında yapılan analizlerin genel dağılımını görün ve bilgi kirliliğinin nabzını tutun.
                </p>
            </div>

            <div className="space-y-6">
                {trends.map(topic => (
                    <div key={topic.id} className="bg-white/5 border border-white/10 rounded-xl p-6 transition-all hover:border-blue-500/30 hover:bg-white/10">
                        <div className="flex justify-between items-start">
                             <h2 className="text-xl font-bold text-gray-100 pr-4">{topic.title}</h2>
                             <span className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
                                Son Güncelleme: {timeAgo(topic.lastUpdated)}
                             </span>
                        </div>
                        <p className="text-sm text-gray-400 mt-2 leading-relaxed">{topic.summary}</p>
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <div className="flex justify-between items-center text-xs text-gray-400">
                                <span>Toplam {topic.totalAnalyzed} analiz</span>
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500"></div>Yalan</span>
                                    <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div>Gerçek</span>
                                    <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-yellow-500"></div>Belirsiz</span>
                                </div>
                            </div>
                            <DistributionBar distribution={topic.distribution} total={topic.totalAnalyzed} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};