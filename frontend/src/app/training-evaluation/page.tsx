'use client';

import { useState, useEffect } from 'react';
import Container from '@/components/Container';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface EvaluationItem {
  id: number;
  name: string;
  description: string;
  score: number;
  maxScore: number;
  category: string;
}

interface UserEvaluation {
  userId: number;
  userName: string;
  evaluationDate: string;
  items: EvaluationItem[];
  totalScore: number;
  maxTotalScore: number;
}

export default function TrainingEvaluation() {
  const searchParams = useSearchParams();
  const userId = searchParams.get('userId');
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [evaluation, setEvaluation] = useState<UserEvaluation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 認証チェック
  useEffect(() => {
    if (isAuthenticated === false) {
      router.push('/login?redirect=true');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    const fetchEvaluation = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // ユーザーの評価一覧を取得
        const response = await fetch(`http://localhost:8000/training-evaluations/user/${userId}`);
        
        if (!response.ok) {
          throw new Error('評価データの取得に失敗しました');
        }
        
        const evaluations = await response.json();
        
        if (evaluations && evaluations.length > 0) {
          // 最新の評価を使用
          const latestEvaluation = evaluations[0];
          
          // ユーザー情報を取得
          const userResponse = await fetch(`http://localhost:8000/users/${userId}`);
          const userData = await userResponse.json();
          
          const evaluationData: UserEvaluation = {
            userId: latestEvaluation.user_id,
            userName: userData.name,
            evaluationDate: latestEvaluation.evaluation_date,
            items: latestEvaluation.items.map((item: any) => ({
              id: item.id,
              name: item.item_name,
              description: item.description,
              score: item.score,
              maxScore: item.max_score,
              category: item.category
            })),
            totalScore: latestEvaluation.total_score,
            maxTotalScore: latestEvaluation.max_total_score
          };
          
          setEvaluation(evaluationData);
        } else {
          setError('評価データが見つかりません');
        }
      } catch (err) {
        console.error('APIエラー:', err);
        setError('データの取得中にエラーが発生しました');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchEvaluation();
    }
  }, [userId]);

  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return 'text-green-600 bg-green-100';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-100';
    if (percentage >= 40) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreEmoji = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return '⭐';
    if (percentage >= 60) return '👍';
    if (percentage >= 40) return '😐';
    return '😔';
  };

  if (loading) {
    return (
      <Container>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">エラーが発生しました</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ホームに戻る
          </Link>
        </div>
      </Container>
    );
  }

  if (!evaluation) {
    return (
      <Container>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">評価データが見つかりません</h1>
          <p className="text-gray-600 mb-4">このユーザーの評価データがまだ登録されていません。</p>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ホームに戻る
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="max-w-4xl mx-auto py-8">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            トレーニング評価カード
          </h1>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-sm text-gray-600">評価対象</div>
                <div className="text-xl font-bold text-gray-800">{evaluation.userName}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">評価日</div>
                <div className="text-xl font-bold text-gray-800">{evaluation.evaluationDate}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">総合評価</div>
                <div className="text-xl font-bold text-blue-600">
                  {evaluation.totalScore}/{evaluation.maxTotalScore}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 評価項目 */}
        <div className="space-y-6">
          {evaluation.items.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                  <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mt-2">
                    {item.category}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className={`text-center px-4 py-2 rounded-lg ${getScoreColor(item.score, item.maxScore)}`}>
                    <div className="text-2xl font-bold">{item.score}</div>
                    <div className="text-xs">/ {item.maxScore}</div>
                  </div>
                  <div className="text-2xl">{getScoreEmoji(item.score, item.maxScore)}</div>
                </div>
              </div>
              
              {/* スコアバー */}
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-300 ${
                    (item.score / item.maxScore) >= 0.8 ? 'bg-green-500' :
                    (item.score / item.maxScore) >= 0.6 ? 'bg-yellow-500' :
                    (item.score / item.maxScore) >= 0.4 ? 'bg-orange-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(item.score / item.maxScore) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* 総合評価 */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">総合評価</h2>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {Math.round((evaluation.totalScore / evaluation.maxTotalScore) * 100)}%
            </div>
            <div className="text-gray-600">
              {evaluation.totalScore} / {evaluation.maxTotalScore} ポイント
            </div>
          </div>
          
          {/* 評価レベル */}
          <div className="mt-4 text-center">
            {(() => {
              const percentage = (evaluation.totalScore / evaluation.maxTotalScore) * 100;
              if (percentage >= 80) return <div className="text-green-600 font-bold">優秀レベル 🏆</div>;
              if (percentage >= 60) return <div className="text-yellow-600 font-bold">良好レベル 👍</div>;
              if (percentage >= 40) return <div className="text-orange-600 font-bold">改善必要 ⚠️</div>;
              return <div className="text-red-600 font-bold">要指導 💪</div>;
            })()}
          </div>
        </div>

        {/* 戻るボタン */}
        <div className="mt-8 text-center">
          <Link 
            href="/" 
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            ホームに戻る
          </Link>
        </div>
      </div>
    </Container>
  );
} 