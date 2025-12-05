import React, { useState } from 'react';
import { FileText, Download, RotateCcw, TrendingUp } from 'lucide-react';

export default function InteractiveThumbnailAudit() {
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [scores, setScores] = useState({
    emotion: { q1: null, q2: null, q3: null },
    text: { q1: null, q2: null, q3: null },
    hierarchy: { q1: null, q2: null, q3: null },
    color: { q1: null, q2: null, q3: null },
    curiosity: { q1: null, q2: null, q3: null }
  });

  const questions = {
    emotion: [
      { id: 'q1', points: 10, text: 'Does your face show CLEAR emotion? (Not neutral 😐)' },
      { id: 'q2', points: 5, text: 'Is your face AT LEAST 40% of the thumbnail?' },
      { id: 'q3', points: 5, text: 'Is the emotion matching the video topic?' }
    ],
    text: [
      { id: 'q1', points: 10, text: 'Is your text 5 WORDS OR LESS?' },
      { id: 'q2', points: 5, text: 'Can you read it on mobile without zooming?' },
      { id: 'q3', points: 5, text: 'Does it have high contrast? (White text + black outline)' }
    ],
    hierarchy: [
      { id: 'q1', points: 10, text: 'Is there ONE clear focal point?' },
      { id: 'q2', points: 5, text: 'Do you use the rule of thirds? (Subject not dead center)' },
      { id: 'q3', points: 5, text: 'Is there visual breathing room? (Not cluttered)' }
    ],
    color: [
      { id: 'q1', points: 10, text: 'Do you use HIGH contrast colors?' },
      { id: 'q2', points: 5, text: 'Does it stand out in a row of 20 other thumbnails?' },
      { id: 'q3', points: 5, text: 'No muddy/dull colors?' }
    ],
    curiosity: [
      { id: 'q1', points: 10, text: 'Does it create a question in the viewer\'s mind?' },
      { id: 'q2', points: 5, text: 'Do you use curiosity elements? (Arrows, vs, $$ amounts)' },
      { id: 'q3', points: 5, text: 'Do you withhold the answer?' }
    ]
  };

  const updateScore = (category, questionId, value) => {
    setScores(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [questionId]: value
      }
    }));
  };

  const calculateTotal = () => {
    let total = 0;
    Object.keys(scores).forEach(category => {
      Object.keys(scores[category]).forEach(q => {
        if (scores[category][q] === true) {
          const question = questions[category].find(item => item.id === q);
          total += question.points;
        }
      });
    });
    return total;
  };

  const resetAudit = () => {
    setScores({
      emotion: { q1: null, q2: null, q3: null },
      text: { q1: null, q2: null, q3: null },
      hierarchy: { q1: null, q2: null, q3: null },
      color: { q1: null, q2: null, q3: null },
      curiosity: { q1: null, q2: null, q3: null }
    });
    setThumbnailUrl('');
  };

  const totalScore = calculateTotal();
  const getVerdict = (score) => {
    if (score >= 80) return { text: '🔥 YOU\'RE COOKING', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-600' };
    if (score >= 60) return { text: '⚠️ DECENT, BUT FIXABLE', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-600' };
    if (score >= 40) return { text: '❌ ACTIVELY HURTING YOUR GROWTH', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-600' };
    return { text: '💀 CHANNEL KILLER', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-600' };
  };

  const verdict = getVerdict(totalScore);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-t-xl shadow-2xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-purple-600" />
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-gray-900">THUMBNAIL AUDIT TOOL</h1>
                <p className="text-sm text-gray-600">Test your thumbnails in 60 seconds</p>
              </div>
            </div>
            <button 
              onClick={resetAudit}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold text-gray-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>

          {/* Thumbnail URL Input */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">PASTE YOUR THUMBNAIL URL (Optional)</label>
            <input
              type="text"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              placeholder="https://i.ytimg.com/vi/..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
            />
            {thumbnailUrl && (
              <div className="mt-4">
                <img src={thumbnailUrl} alt="Thumbnail preview" className="max-w-md w-full rounded-lg shadow-lg" />
              </div>
            )}
          </div>

          {/* Score Display */}
          <div className={`p-6 rounded-xl border-4 ${verdict.border} ${verdict.bg} mb-6`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-600 mb-1">YOUR SCORE</p>
                <p className={`text-5xl font-black ${verdict.color}`}>{totalScore}/100</p>
              </div>
              <div className="text-right">
                <p className={`text-2xl font-black ${verdict.color}`}>{verdict.text}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {totalScore >= 60 ? 'Keep optimizing!' : 'Time to redesign.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white shadow-2xl">
          {Object.keys(questions).map((category, idx) => (
            <CategorySection
              key={category}
              title={category.toUpperCase()}
              number={idx + 1}
              questions={questions[category]}
              scores={scores[category]}
              updateScore={(qId, val) => updateScore(category, qId, val)}
              color={['red', 'blue', 'green', 'yellow', 'purple'][idx]}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-b-xl shadow-2xl p-6 md:p-8 text-center">
          <h3 className="text-2xl md:text-3xl font-black mb-3">
            {totalScore < 60 ? 'YOUR THUMBNAILS ARE KILLING YOUR GROWTH' : 'WANT TO OPTIMIZE FURTHER?'}
          </h3>
          <p className="text-lg mb-6 opacity-90">
            {totalScore < 60 
              ? 'I redesign thumbnails for finance YouTubers who want to scale. Monthly packages include brand development, unlimited revisions, and 4-8 thumbnails/month.'
              : 'Even great thumbnails can be optimized. Let\'s take your CTR from good to elite.'}
          </p>
          <div className="bg-white text-purple-600 font-black text-xl py-4 px-8 rounded-lg inline-block hover:scale-105 transition-transform cursor-pointer">
            DM ME "THUMBNAILS" ON TWITTER
          </div>
          <p className="text-sm mt-4 opacity-75">@FlickzPSD | Starting at $997/month</p>
        </div>
      </div>
    </div>
  );
}

function CategorySection({ title, number, questions, scores, updateScore, color }) {
  const colors = {
    red: 'bg-red-600',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    yellow: 'bg-yellow-600',
    purple: 'bg-purple-600'
  };

  return (
    <div className="border-t-4 border-gray-200 p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
        <span className={`${colors[color]} text-white px-3 py-1 rounded text-lg`}>{String(number).padStart(2, '0')}</span>
        {title}
      </h2>
      <div className="space-y-4">
        {questions.map((q) => (
          <QuestionRow
            key={q.id}
            question={q}
            value={scores[q.id]}
            onChange={(val) => updateScore(q.id, val)}
          />
        ))}
      </div>
    </div>
  );
}

function QuestionRow({ question, value, onChange }) {
  return (
    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-purple-400 transition-colors">
      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => onChange(true)}
          className={`w-12 h-12 rounded-lg border-2 font-bold text-lg transition-all ${
            value === true 
              ? 'bg-green-600 text-white border-green-600 scale-105' 
              : 'bg-white text-green-600 border-green-600 hover:bg-green-50'
          }`}
        >
          ✓
        </button>
        <button
          onClick={() => onChange(false)}
          className={`w-12 h-12 rounded-lg border-2 font-bold text-lg transition-all ${
            value === false 
              ? 'bg-red-600 text-white border-red-600 scale-105' 
              : 'bg-white text-red-600 border-red-600 hover:bg-red-50'
          }`}
        >
          ✗
        </button>
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-gray-800 font-semibold">{question.text}</p>
          <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shrink-0">
            {question.points}pts
          </span>
        </div>
      </div>
    </div>
  );
}