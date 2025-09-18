import { supabase } from '../supabase';
import type { TrendTopic } from '../types';

export const getTrendingTopics = async (): Promise<TrendTopic[]> => {
  try {
    const { data, error } = await supabase
      .from('trends')
      .select('*')
      .order('lastUpdated', { ascending: false })
      .limit(10);

    if (error) {
      throw error;
    }

    // Supabase'den gelen veriyi TrendTopic[] tipine dönüştür.
    // Veritabanı sütun adları ile types.ts'deki alan adlarının eşleştiğinden emin olun.
    return data as TrendTopic[];

  } catch (error) {
    console.error("Error fetching trends from Supabase:", error);
    throw new Error('Trend verileri Supabase\'den alınamadı.');
  }
};
