'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo/logo.png"
              alt="サイトロゴ"
              width={120}
              height={40}
              className="object-contain"
            />
            <span className="ml-2 text-2xl font-bold text-gray-800">
            アズトレ
            </span>
          </Link>
          
          {/* デスクトップメニュー */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/"        className="text-gray-600 hover:text-gray-900">Home</Link>
            {currentUser && (
              <Link href="/test-results" className="text-gray-600 hover:text-gray-900">Test Results</Link>
            )}
            <Link href="/flexibility"  className="text-gray-600 hover:text-gray-900">Stretch</Link>
            {currentUser && (
              <Link href="/training-evaluation?userId=1" className="text-gray-600 hover:text-gray-900">Training Evaluation</Link>
            )}
            <Link href="/about" className="text-gray-600 hover:text-gray-900">
              About
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900">
              Contact
            </Link>
            
            {/* ユーザー情報とログアウトボタン */}
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  ようこそ、{currentUser.name}さん
                </span>
                <button
                  onClick={logout}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  ログアウト
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-gray-600 hover:text-gray-900">
                ログイン
              </Link>
            )}
          </div>

          {/* モバイルメニューボタン */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* モバイルメニュー */}
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              {currentUser && (
                <Link href="/test-results" className="text-gray-600 hover:text-gray-900">
                  Test Results
                </Link>
              )}
              <Link href="/flexibility" className="text-gray-600 hover:text-gray-900">
                Stretch
              </Link>
              {currentUser && (
                <Link href="/training-evaluation?userId=1" className="text-gray-600 hover:text-gray-900">
                  Training Evaluation
                </Link>
              )}
              <Link href="/about" className="text-gray-600 hover:text-gray-900">
                About
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900">
                Contact
              </Link>
              
              {/* モバイル用ユーザー情報 */}
              {currentUser ? (
                <>
                  <div className="border-t pt-4">
                    <div className="text-sm text-gray-600 mb-2">
                      ようこそ、{currentUser.name}さん
                    </div>
                    <button
                      onClick={logout}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      ログアウト
                    </button>
                  </div>
                </>
              ) : (
                <Link href="/login" className="text-gray-600 hover:text-gray-900">
                  ログイン
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header; 