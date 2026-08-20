import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, HeartHandshake, Sparkles, X } from 'lucide-react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageCode;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const isEn = currentLanguage === 'en';

  const [rating, setRating] = useState<number>(5);
  const [comments, setComments] = useState<string>('');
  const [costSaved, setCostSaved] = useState<string>(isEn ? '₹2,000 - ₹5,000 per acre' : '₹2,000 - ₹5,000 प्रति एकड़');
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative overflow-hidden space-y-5">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {isEn ? 'Thank you, Farmer Friend!' : 'धन्यवाद किसान भाई! (Thank You)'}
            </h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              {isEn
                ? 'Your feedback helps refine agronomy recommendations for farmers across rural India.'
                : 'आपकी प्रतिक्रिया से AI मॉडल को ग्रामीण भारत के सभी किसानों के लिए और अधिक सटीक बनाने में मदद मिलेगी।'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>SIH 2025 Feedback Loop</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 font-serif">
                {isEn ? 'Farmer Feedback & Advisory Impact' : 'किसान अनुभव व प्रतिक्रिया (Feedback)'}
              </h3>
              <p className="text-xs text-slate-500">
                {isEn
                  ? 'Did this advisory help lower chemical input costs or recover crop health?'
                  : 'क्या इस सलाह से आपकी लागत घटी या फसल का रोग ठीक हुआ?'}
              </p>
            </div>

            {/* Star Rating */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                {isEn ? 'Advisory Accuracy Rating:' : 'सलाह की सटीकता (Accuracy Rating):'}
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Cost Saving */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                {isEn ? 'Estimated Input Cost Saved:' : 'अनुमानित रासायनिक खाद/कीटनाशक बचत:'}
              </label>
              <select
                value={costSaved}
                onChange={(e) => setCostSaved(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800"
              >
                <option>{isEn ? '₹1,000 - ₹2,000 per acre' : '₹1,000 - ₹2,000 प्रति एकड़'}</option>
                <option>{isEn ? '₹2,000 - ₹5,000 per acre' : '₹2,000 - ₹5,000 प्रति एकड़'}</option>
                <option>{isEn ? 'More than ₹5,000' : '₹5,000 से अधिक'}</option>
                <option>{isEn ? 'Currently evaluating' : 'अभी प्रयोग कर रहे हैं'}</option>
              </select>
            </div>

            {/* Text Comments */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                {isEn ? 'Suggestions or Comments:' : 'सुझाव या टिप्पणी (Any Suggestions):'}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder={isEn ? "e.g., Provide more biological pest control formulations..." : "उदा. मुझे जैविक कीटनाशक बनाने की और विधियां चाहिए..."}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md shadow-emerald-700/20 cursor-pointer"
            >
              {isEn ? 'Submit Feedback' : 'प्रतिक्रिया सबमिट करें (Submit Feedback)'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
