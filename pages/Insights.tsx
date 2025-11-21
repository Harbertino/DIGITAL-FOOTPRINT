import React, { useState } from 'react';
import { AnalysisResult, AppScreen } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Share2, X, Check, Copy, Shield, SlidersHorizontal, Twitter, Linkedin, Instagram, Facebook, MoreHorizontal, Link, Heart, Briefcase, Zap, Fingerprint, Activity, AlertTriangle } from 'lucide-react';

interface InsightsProps {
  data: AnalysisResult | null;
  setScreen: (screen: AppScreen) => void;
}

export const Insights: React.FC<InsightsProps> = ({ data, setScreen }) => {
  const [shareConfig, setShareConfig] = useState<{ type: 'overview' | 'evidence', title?: string, value?: number } | null>(null);
  
  const [isAnonymized, setIsAnonymized] = useState(true);
  const [showScores, setShowScores] = useState(true);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  if (!data) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">🔍</span>
        </div>
        <h2 className="text-xl font-bold text-white">No Data Available</h2>
        <p className="text-gray-400 text-sm max-w-xs mx-auto">Analyze your footprint to generate your digital personality map.</p>
        <button 
          onClick={() => setScreen(AppScreen.Analyze)}
          className="px-6 py-3 bg-[#6B4CFF] text-white rounded-full font-medium"
        >
          Go to Analyze
        </button>
      </div>
    );
  }

  const chartData = [
    { subject: 'Empathy', A: data.scores.empathy, fullMark: 100 },
    { subject: 'Toxicity', A: data.scores.toxicity, fullMark: 100 },
    { subject: 'Authenticity', A: data.scores.authenticity, fullMark: 100 },
    { subject: 'Professional', A: data.scores.professionalism, fullMark: 100 },
    { subject: 'Clarity', A: data.scores.clarity, fullMark: 100 },
    { subject: 'Consistency', A: data.scores.consistency, fullMark: 100 },
  ];

  const getIconForDimension = (title: string) => {
    switch(title?.toLowerCase()) {
        case 'empathy': return <Heart size={48} className="text-white mb-4" />;
        case 'toxicity': return <AlertTriangle size={48} className="text-white mb-4" />;
        case 'authenticity': return <Fingerprint size={48} className="text-white mb-4" />;
        case 'professionalism': return <Briefcase size={48} className="text-white mb-4" />;
        case 'clarity': return <Zap size={48} className="text-white mb-4" />;
        case 'consistency': return <Activity size={48} className="text-white mb-4" />;
        default: return null;
    }
  };

  const generateShareLink = () => {
      return `https://digitalmirror.app/share/${isAnonymized ? 'anon' : 'user'}/${Math.random().toString(36).substr(2, 9)}`;
  };

  const generateShareText = () => {
    if (!shareConfig) return '';

    const persona = isAnonymized ? "A Hidden Identity" : data.personaName;
    const link = generateShareLink();
    
    if (shareConfig.type === 'evidence' && shareConfig.title) {
        return `My digital footprint analysis reveals my ${shareConfig.title} level is ${shareConfig.value}%. \n\nAnalyzed by Digital Mirror AI. ${link} #DigitalMirror #${shareConfig.title}`;
    }
    
    const insight = data.insight;
    let text = `Digital Mirror Analysis:\nPersona: ${persona}\n\n"${insight}"`;

    if (showScores) {
      text += `\n\nEmpathy: ${data.scores.empathy}%\nProfessionalism: ${data.scores.professionalism}%`;
    }
    
    text += `\n\nDiscover your digital footprint energy. ${link} #DigitalMirror`;
    return text;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generateShareLink());
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };
  
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Digital Mirror Analysis',
          text: generateShareText(),
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
      handleCopy();
    }
  };

  const handleTwitterShare = () => {
    const text = generateShareText();
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleLinkedInShare = () => {
    const text = generateShareText();
    const url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleFacebookShare = () => {
    const link = generateShareLink();
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`;
    window.open(url, '_blank');
  };

  const handleInstagramShare = () => {
    handleNativeShare();
  };

  return (
    <div className="space-y-6 pb-32 relative">
       <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Insights</h1>
          <p className="text-gray-400 text-sm">{data.personaName}</p>
        </div>
        <button 
          onClick={() => setShareConfig({ type: 'overview' })}
          className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
        >
          <Share2 size={20} className="text-[#0D9EFF]" />
        </button>
      </div>

      {/* Radar Chart */}
      <div className="h-80 w-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#DADBE2', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Score"
              dataKey="A"
              stroke="#6B4CFF"
              strokeWidth={2}
              fill="#6B4CFF"
              fillOpacity={0.4}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0F0F15', borderColor: '#333', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Cards (Evidence Cards) */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Key Dimensions</h3>
        {Object.entries(data.scores).map(([key, value]) => (
            <GlassCard key={key} className="flex items-center justify-between py-4 group">
              <div className="flex items-center space-x-3 flex-1">
                <div className="flex flex-col w-full">
                  <span className="capitalize text-white font-medium">{key}</span>
                  <div className="w-full max-w-[140px] h-1 bg-white/10 rounded-full mt-2">
                    <div 
                      className={`h-full rounded-full ${
                        key === 'toxicity' && (value as number) > 50 ? 'bg-red-500' : 'bg-gradient-to-r from-[#6B4CFF] to-[#0D9EFF]'
                      }`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                  <span className="text-xl font-bold text-white">{value}</span>
                  <button 
                      onClick={() => setShareConfig({ type: 'evidence', title: key.charAt(0).toUpperCase() + key.slice(1), value: value as number })}
                      className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/20 hover:scale-105 transition-all"
                      aria-label={`Share ${key} score`}
                  >
                      <Share2 size={16} />
                  </button>
              </div>
            </GlassCard>
        ))}
      </div>

      <GlassCard className="border border-[#0D9EFF]/30 bg-[#0D9EFF]/5">
        <h3 className="text-[#0D9EFF] font-bold mb-2">AI Summary</h3>
        <p className="text-sm text-gray-300 italic">"{data.insight}"</p>
      </GlassCard>

      {/* Share Modal Overlay */}
      {shareConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShareConfig(null)} />
          
          <div className="relative w-full max-w-md bg-[#0F0F15] border border-white/10 rounded-2xl overflow-hidden shadow-2xl transform transition-all scale-100 flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b border-white/10 shrink-0">
              <h3 className="text-lg font-bold text-white">
                  {shareConfig.type === 'evidence' ? 'Share Evidence' : 'Share Overview'}
              </h3>
              <button onClick={() => setShareConfig(null)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-4 space-y-6 custom-scrollbar">
              
              {/* Mock Social Media Post */}
              <div className="bg-[#16161e] rounded-xl border border-white/5 p-4 shadow-lg">
                
                {/* Post Header */}
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isAnonymized ? 'bg-gradient-to-br from-gray-700 to-gray-900' : 'bg-gradient-to-br from-[#6B4CFF] to-[#0D9EFF] p-[1px]'}`}>
                     {isAnonymized ? (
                       <Shield size={18} className="text-gray-400" />
                     ) : (
                       <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full rounded-full object-cover border border-[#0F0F15]" />
                     )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white leading-tight">
                      {isAnonymized ? "Anonymous Traveler" : "Alex Sterling"}
                    </span>
                    <span className="text-xs text-gray-500 leading-tight">
                      @{isAnonymized ? "digital_mirror_user" : "alexsterling"}
                    </span>
                  </div>
                </div>

                {/* Post Body (Text) */}
                <p className="text-sm text-gray-300 mb-3 whitespace-pre-wrap leading-relaxed font-sans">
                  {generateShareText()}
                </p>

                {/* Post Visual Attachment (Card) */}
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-white/10 bg-gradient-to-br from-[#1A1A24] to-[#0F0F15] group">
                   {/* Abstract Background within card */}
                   <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#6B4CFF] rounded-full blur-[60px] opacity-20" />
                   <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#0D9EFF] rounded-full blur-[60px] opacity-20" />
                   
                   {shareConfig.type === 'overview' ? (
                       // OVERVIEW CARD VISUAL
                       <div className="absolute inset-0 flex flex-col justify-between p-5 z-10">
                         <div className="flex justify-between items-start">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-[10px] uppercase tracking-widest text-[#0D9EFF] font-bold">Digital Mirror</span>
                                <div className="w-1 h-1 rounded-full bg-white/30"></div>
                                <span className="text-[10px] text-gray-400">{new Date().toLocaleDateString()}</span>
                              </div>
                              <h2 className="text-2xl font-bold text-white leading-tight max-w-[80%]">
                                {isAnonymized ? "Hidden Identity" : data.personaName}
                              </h2>
                            </div>
                         </div>

                         <div className="space-y-3">
                           {showScores && (
                            <>
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span className="text-gray-400">Empathy</span>
                                  <span className="text-white font-mono">{data.scores.empathy}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                  <div className="h-full bg-[#6B4CFF]" style={{ width: `${data.scores.empathy}%` }} />
                                </div>
                              </div>
                              
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span className="text-gray-400">Professionalism</span>
                                  <span className="text-white font-mono">{data.scores.professionalism}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#0D9EFF]" style={{ width: `${data.scores.professionalism}%` }} />
                                </div>
                              </div>
                            </>
                           )}
                           
                           <p className="text-xs text-gray-200 italic leading-relaxed bg-white/5 p-3 rounded-lg border-l-2 border-[#6B4CFF]">
                             "{data.insight}"
                           </p>
                         </div>
                       </div>
                   ) : (
                       // EVIDENCE CARD VISUAL
                       <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6">
                           <span className="text-sm font-bold uppercase tracking-widest text-[#0D9EFF] mb-4">Evidence Card</span>
                           
                           {/* Dynamic Icon */}
                           {shareConfig.title && getIconForDimension(shareConfig.title)}

                           <div className="text-center">
                               <h2 className="text-3xl font-bold text-white mb-2">
                                   {shareConfig.title}
                               </h2>
                               <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                                   {shareConfig.value}%
                               </div>
                           </div>

                           <div className="w-full max-w-[150px] h-2 bg-white/10 rounded-full mt-6 overflow-hidden">
                                <div 
                                    className="h-full bg-gradient-to-r from-[#6B4CFF] to-[#0D9EFF]" 
                                    style={{ width: `${shareConfig.value}%` }} 
                                />
                           </div>
                           
                           <div className="absolute bottom-4 flex items-center space-x-2 opacity-60">
                               <div className="w-1.5 h-1.5 bg-[#0D9EFF] rounded-full"></div>
                               <span className="text-[10px] uppercase tracking-widest text-white">Digital Mirror AI</span>
                           </div>
                       </div>
                   )}
                </div>
              </div>
            </div>

            {/* Controls Footer */}
            <div className="p-4 bg-[#13131C] border-t border-white/5 shrink-0 space-y-4">
              
              {/* Toggles */}
              <div className="flex space-x-2">
                <button 
                  onClick={() => setIsAnonymized(!isAnonymized)}
                  className={`flex-1 flex items-center justify-center space-x-2 p-2.5 rounded-lg border transition-all ${isAnonymized ? 'bg-[#6B4CFF]/20 border-[#6B4CFF] text-white' : 'bg-white/5 border-transparent text-gray-400'}`}
                >
                  <Shield size={16} />
                  <span className="text-xs font-medium">Anonymize</span>
                </button>
                
                {/* Only show Stats toggle if in Overview mode */}
                {shareConfig.type === 'overview' && (
                    <button 
                      onClick={() => setShowScores(!showScores)}
                      className={`flex-1 flex items-center justify-center space-x-2 p-2.5 rounded-lg border transition-all ${showScores ? 'bg-[#0D9EFF]/20 border-[#0D9EFF] text-white' : 'bg-white/5 border-transparent text-gray-400'}`}
                    >
                      <SlidersHorizontal size={16} />
                      <span className="text-xs font-medium">Stats</span>
                    </button>
                )}
              </div>

              <div className="border-t border-white/5 pt-4">
                 <span className="text-[10px] uppercase text-gray-500 font-bold tracking-widest block mb-3">Share to Platform</span>
                 
                 <div className="grid grid-cols-3 gap-3">
                    <button 
                      onClick={handleInstagramShare}
                      className="flex flex-col items-center justify-center space-y-1 p-2 rounded-xl bg-gradient-to-br from-[#F58529]/10 via-[#DD2A7B]/10 to-[#8134AF]/10 hover:bg-white/10 transition-colors group"
                    >
                      <Instagram size={20} className="text-[#DD2A7B]" />
                      <span className="text-[9px] text-[#DD2A7B]/80">Instagram</span>
                    </button>

                    <button 
                      onClick={handleFacebookShare}
                      className="flex flex-col items-center justify-center space-y-1 p-2 rounded-xl bg-[#1877F2]/10 hover:bg-[#1877F2]/20 transition-colors group"
                    >
                      <Facebook size={20} className="text-[#1877F2]" />
                      <span className="text-[9px] text-[#1877F2]/80">Facebook</span>
                    </button>

                    <button 
                      onClick={handleTwitterShare}
                      className="flex flex-col items-center justify-center space-y-1 p-2 rounded-xl bg-black/20 hover:bg-black/40 transition-colors group"
                    >
                      <Twitter size={20} className="text-white" />
                      <span className="text-[9px] text-white/80">X</span>
                    </button>

                    <button 
                      onClick={handleLinkedInShare}
                      className="flex flex-col items-center justify-center space-y-1 p-2 rounded-xl bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 transition-colors group"
                    >
                      <Linkedin size={20} className="text-[#0A66C2]" />
                      <span className="text-[9px] text-[#0A66C2]/80">LinkedIn</span>
                    </button>

                    <button 
                      onClick={handleCopy}
                      className="flex flex-col items-center justify-center space-y-1 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} className="text-gray-300" />}
                      <span className="text-[9px] text-gray-400">{copied ? 'Copied' : 'Copy Text'}</span>
                    </button>

                    <button 
                      onClick={handleCopyLink}
                      className="flex flex-col items-center justify-center space-y-1 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      {linkCopied ? <Check size={20} className="text-green-400" /> : <Link size={20} className="text-gray-300" />}
                      <span className="text-[9px] text-gray-400">{linkCopied ? 'Copied' : 'Copy Link'}</span>
                    </button>

                     <button 
                      onClick={handleNativeShare}
                      className="col-span-3 flex flex-row items-center justify-center space-x-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors mt-1"
                    >
                      <MoreHorizontal size={16} className="text-gray-300" />
                      <span className="text-xs text-gray-400">More Sharing Options</span>
                    </button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};