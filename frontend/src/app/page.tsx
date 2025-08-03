/* eslint-disable @typescript-eslint/ban-ts-comment, @typescript-eslint/no-unused-vars */
'use client';

import Container from '@/components/Container';
import Link from 'next/link';
import { FaChartLine, FaUserFriends, FaClipboardList, FaHeart } from 'react-icons/fa';

export default function Home() {
  const features = [
    {
      title: 'テスト結果',
      description: '体力テストの結果を記録・確認',
      icon: FaChartLine,
      href: '/test-results',
      color: 'bg-blue-500 hover:bg-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: '柔軟性チェック',
      description: '柔軟性テストを実施',
      icon: FaHeart,
      href: '/flexibility',
      color: 'bg-green-500 hover:bg-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'トレーニング評価',
      description: 'ユーザーのトレーニング評価を確認',
      icon: FaClipboardList,
      href: '/training-evaluation?userId=1',
      color: 'bg-red-500 hover:bg-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'ユーザー管理',
      description: 'ユーザー情報の登録・編集',
      icon: FaUserFriends,
      href: '/users',
      color: 'bg-purple-500 hover:bg-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: '結果一覧',
      description: '全ユーザーの結果を確認',
      icon: FaClipboardList,
      href: '/physical-test-results',
      color: 'bg-orange-500 hover:bg-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <Container className="min-h-screen">
      {/* ヒーローセクション */}
      <section className="text-center py-16 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl mb-12">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Performance Test
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            データ駆動型トレーニングで、新しい自分に出会う。
            科学的なアプローチで体力向上をサポートします。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/test-results"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <FaChartLine className="mr-2" />
              テスト結果を記録
            </Link>
            <Link
              href="/flexibility"
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <FaHeart className="mr-2" />
              柔軟性チェック
            </Link>
          </div>
        </div>
      </section>

      {/* 機能カードセクション */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          機能一覧
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Link
                key={index}
                href={feature.href}
                className={`group block p-6 rounded-2xl ${feature.bgColor} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-full ${feature.color} text-white mr-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-4 flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                  詳細を見る
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 統計セクション */}
      <section className="bg-gray-50 rounded-3xl p-8 mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          利用統計
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
            <div className="text-gray-600">登録ユーザー</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
            <div className="text-gray-600">テスト実施回数</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
            <div className="text-gray-600">満足度</div>
          </div>
        </div>
      </section>

      {/* お知らせセクション */}
      <section className="bg-white rounded-3xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          お知らせ
        </h2>
        <div className="space-y-4">
          <div className="flex items-center p-4 bg-blue-50 rounded-lg">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
            <div>
              <div className="font-semibold text-gray-800">新機能追加</div>
              <div className="text-gray-600">柔軟性チェック機能を追加しました</div>
            </div>
          </div>
          <div className="flex items-center p-4 bg-green-50 rounded-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
            <div>
              <div className="font-semibold text-gray-800">システム更新</div>
              <div className="text-gray-600">UI/UXを改善しました</div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}