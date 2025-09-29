# 🛡️ Yapay Zeka Destekli Yalan Haber Tespiti - Gerçeklik Kalkanı

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

[![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-green.svg)](https://vitejs.dev/)
[![Google AI](https://img.shields.io/badge/Google%20AI-Gemini%202.0%20Flash-orange.svg)](https://ai.google.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-2.57.4-green.svg)](https://supabase.com/)

**Gelişmiş yapay zeka ile haberlerin ve makalelerin güvenilirliğini saniyeler içinde analiz edin**

[🚀 Demo](#demo) • [📖 Özellikler](#özellikler) • [🛠️ Kurulum](#kurulum) • [📱 Kullanım](#kullanım) • [🤝 Katkıda Bulunma](#katkıda-bulunma)

</div>

---

## 📝 Proje Hakkında

**Gerçeklik Kalkanı**, günümüzün bilgi kirliliği sorununa karşı geliştirilmiş, yapay zeka destekli gelişmiş bir haber doğrulama sistemidir. Google Gemini 2.0 Flash modeli ile güçlendirilmiş bu platform, metin, URL ve görsel içerikleri çok boyutlu olarak analiz ederek kullanıcılara güvenilirlik raporu sunar.

### 🎯 Misyon
Dijital çağda artan yanlış bilgi salgınına karşı, herkesin erişebileceği, kolay kullanılabilir ve güvenilir bir doğrulama aracı sunmak.

### 🔬 Teknik Altyapı
- **Frontend**: React 19.1.1 + TypeScript 5.8.2
- **Build Tool**: Vite 6.2.0
- **AI Engine**: Google Gemini 2.0 Flash Model
- **Backend**: Supabase
- **UI Framework**: Tailwind CSS
- **State Management**: React Hooks + Local Storage

---

## ✨ Özellikler

### 🔍 **Üç Farklı Analiz Türü**

#### 1. 📊 **Kanıt Odaklı Doğruluk Analizi**
- İddiaları tespit eder ve kanıtlarla doğrular
- Kaynak güvenilirliği değerlendirmesi
- Detaylı claim-by-claim analiz
- Kanıt bağlantıları ve referanslar

#### 2. ⚖️ **Taraflılık Analizi**
- Siyasi ve ideolojik önyargıları tespit eder
- Dil tonunu ve kelime seçimlerini analiz eder
- Farklı bakış açılarının temsilini değerlendirir
- Objektiflik puanlaması

#### 3. 🎭 **Propaganda Tespiti**
- Manipülatif teknikleri belirler
- Duygusal manipülasyon seviyesini ölçer
- Propaganda stratejilerini kategorize eder
- Etki düzeyi değerlendirmesi

### 📱 **Çoklu Girdi Desteği**

#### 📝 **Metin Analizi**
- Haber makaleleri
- Sosyal medya paylaşımları
- Blog yazıları
- Uzun form içerikler

#### 🔗 **URL Analizi**
- Web sitesi otomatik taramma
- Meta veri analizi
- İçerik çıkarma
- Kaynak doğrulama

#### 🖼️ **Görsel Analizi**
- PNG, JPG, WEBP formatları
- Görsel manipülasyon tespiti
- AI üretimi tespit etme
- Metadata analizi

### 🎨 **Kullanıcı Deneyimi**

#### 📊 **Akıllı Raporlama**
- Güvenilirlik puanı (0-100)
- Detaylı analiz sonuçları
- Görsel güven göstergesi
- Paylaşılabilir raporlar

#### 📈 **Analiz Geçmişi**
- Yerel kayıt sistemi
- Geçmiş analizlere erişim
- Trend takibi
- Export özellikleri

#### 🌙 **Modern Arayüz**
- Responsive tasarım
- Dark/Light mod desteği
- Accessibility uyumlu
- Mobile-first yaklaşım

---

## 🛠️ Kurulum

### 📋 Gereksinimler
- **Node.js** (v16.0.0 veya üzeri)
- **npm** veya **yarn**
- **Google AI Studio API Key**

### 🚀 Hızlı Başlangıç

1. **Projeyi klonlayın:**
   ```bash
   git clone https://github.com/Ahmet7851/yapay-zeka-destekli-yalan-haber-tespiti.git
   cd yapay-zeka-destekli-yalan-haber-tespiti
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **API anahtarını yapılandırın:**
   
   `config.ts` dosyasında `GEMINI_API_KEY` değişkenini güncelleyin:
   ```typescript
   export const AppConfig = {
     GEMINI_API_KEY: "YOUR_GEMINI_API_KEY_HERE"
   };
   ```
   
   > 💡 [Google AI Studio](https://aistudio.google.com/app/apikey)'dan ücretsiz API anahtarı alabilirsiniz.

4. **Uygulamayı çalıştırın:**
   ```bash
   npm run dev
   ```

5. **Tarayıcıda açın:**
   ```
   http://localhost:5173
   ```

### 🏗️ Build ve Deploy

```bash
# Production build
npm run build

# Build önizleme
npm run preview
```

---

## 📱 Kullanım

### 🔍 **Analiz Yapma**

1. **Girdi Türü Seçin:**
   - **Metin**: Haberi doğrudan yapıştırın
   - **URL**: Haber bağlantısını girin
   - **Görsel**: Resim dosyası yükleyin

2. **Analiz Türü Belirleyin:**
   - Kanıt Odaklı Doğruluk Analizi
   - Taraflılık Analizi
   - Propaganda Tespiti

3. **Ek Seçenekler:**
   - Görsel özgünlük kontrolü (görseller için)

4. **Analiz Et** butonuna tıklayın

### 📊 **Sonuçları Anlama**

- **Güvenilirlik Puanı**: 0-100 arası değerlendirme
- **Genel Değerlendirme**: Ana sonuç kategorisi
- **Detaylı Analiz**: Madde madde açıklamalar
- **Kanıt Bağlantıları**: Doğrulama kaynakları

### 📈 **Geçmiş Yönetimi**

- Tüm analizler otomatik kaydedilir
- Geçmiş analizlere kolay erişim
- Filtreleme ve arama özellikleri
- Rapor paylaşım linkleri

---

## 🖼️ Proje Görselleri

> 📷 **Not**: Proje görselleri aşağıya eklenecektir.

### Ana Sayfa
![Ana Sayfa](proje-görselleri-buraya-eklenecek)

### Analiz Formu
![Analiz Formu](proje-görselleri-buraya-eklenecek)

### Sonuç Ekranı
![Sonuç Ekranı](proje-görselleri-buraya-eklenecek)

### Geçmiş Analizler
![Geçmiş](proje-görselleri-buraya-eklenecek)

### Responsive Tasarım
![Mobile View](proje-görselleri-buraya-eklenecek)

---

## 🏗️ Proje Yapısı

```
📁 yapay-zeka-destekli-yalan-haber-tespiti/
├── 📁 components/          # React bileşenleri
│   ├── 📄 AnalysisForm.tsx      # Ana analiz formu
│   ├── 📄 AnalysisHistory.tsx   # Geçmiş analizler
│   ├── 📄 ResultDisplay.tsx     # Sonuç gösterimi
│   ├── 📄 StreamingResult.tsx   # Canlı analiz
│   ├── 📄 ConfidenceMeter.tsx   # Güven göstergesi
│   ├── 📄 ReportView.tsx        # Rapor görünümü
│   └── 📁 icons/                # SVG ikonlar
├── 📁 services/           # API servisleri
│   ├── 📄 geminiService.ts      # Google AI entegrasyonu
│   ├── 📄 feedbackService.ts    # Geri bildirim sistemi
│   └── 📄 trendsService.ts      # Trend analizi
├── 📁 hooks/             # Custom React hooks
│   └── 📄 useLocalStorage.ts    # Yerel depolama
├── 📁 data/              # Mock veriler
│   └── 📄 mockTrendData.ts      # Test verileri
├── 📄 App.tsx            # Ana uygulama
├── 📄 types.ts           # TypeScript türleri
├── 📄 config.ts          # Yapılandırma
├── 📄 firebase.ts        # Firebase konfigürasyonu
└── 📄 supabase.ts        # Supabase konfigürasyonu
```

---

## 🔧 API Entegrasyonu

### Google Gemini 2.0 Flash

```typescript
// Örnek kullanım
import { analyzeContentStream } from './services/geminiService';

const analysisResult = await analyzeContentStream({
  type: 'text',
  value: 'Analiz edilecek haber metni',
  analysisType: 'fact_check'
});
```

### Desteklenen Analiz Türleri

| Tür | Açıklama | Response Format |
|-----|----------|-----------------|
| `fact_check` | Kanıt odaklı doğruluk | Claims, evidence, sources |
| `bias` | Taraflılık analizi | Bias level, indicators |
| `propaganda` | Propaganda tespiti | Techniques, manipulation |

---

## 🔒 Güvenlik ve Gizlilik

- ✅ **Veri Şifreleme**: Tüm iletişim HTTPS üzerinden
- ✅ **Yerel Depolama**: Hassas veriler yerel cihazda
- ✅ **API Güvenliği**: Rate limiting ve authentication
- ✅ **No Tracking**: Kullanıcı takibi yapılmaz
- ✅ **GDPR Uyumlu**: Avrupa veri koruma standartları

---

## 🤝 Katkıda Bulunma

Projeye katkıda bulunmak için:

1. **Fork** edin
2. **Feature branch** oluşturun (`git checkout -b feature/AmazingFeature`)
3. **Commit** yapın (`git commit -m 'Add some AmazingFeature'`)
4. **Push** edin (`git push origin feature/AmazingFeature`)
5. **Pull Request** açın

### 🐛 Bug Bildirimi
- [Issues](https://github.com/Ahmet7851/yapay-zeka-destekli-yalan-haber-tespiti/issues) sayfasından bug bildirebilirsiniz
- Detaylı açıklama ve repro adımları eklemeyi unutmayın

### 💡 Özellik Önerileri
- Yeni özellik önerilerinizi Issues bölümünden paylaşabilirsiniz
- Mevcut özellikler için iyileştirme önerileri de memnuniyetle karşılanır

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

---

## 👨‍💻 Geliştirici

**Ahmet**
- GitHub: [@Ahmet7851](https://github.com/Ahmet7851)
- LinkedIn: [LinkedIn Profilim](https://linkedin.com/in/your-profile)

---

## 🙏 Teşekkürler

- **Google AI Team** - Gemini 2.0 Flash API
- **Supabase Team** - Backend hizmetleri
- **React Community** - Framework desteği
- **Open Source Community** - İlham ve araçlar

---

## 📊 İstatistikler

![GitHub stars](https://img.shields.io/github/stars/Ahmet7851/yapay-zeka-destekli-yalan-haber-tespiti?style=social)
![GitHub forks](https://img.shields.io/github/forks/Ahmet7851/yapay-zeka-destekli-yalan-haber-tespiti?style=social)
![GitHub issues](https://img.shields.io/github/issues/Ahmet7851/yapay-zeka-destekli-yalan-haber-tespiti)
![GitHub license](https://img.shields.io/github/license/Ahmet7851/yapay-zeka-destekli-yalan-haber-tespiti)

---

<div align="center">

**Gerçeği Anında Ortaya Çıkarın** 🛡️

*Yapay zeka ile desteklenen güvenilir haber doğrulama deneyimi*

</div>
