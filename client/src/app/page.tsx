"use client"

import { Navigation } from '@/components/navigation'
import { VideoSection } from '@/components/video-section'
import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function Home() {
  const { t, isLoaded } = useTranslation()

  // Show loading state while translations are loading
  if (!isLoaded) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pyrotame-blue mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Loading translations...</p>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">{t('hero.title')}</span>
              <span className="block text-2xl sm:text-3xl mt-2 text-gray-600 dark:text-gray-300">
                {t('hero.subtitle')}
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('hero.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('hero.viewProducts')}
              </Link>
              <Link
                href="/technology"
                className="border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('hero.learnTechnology')}
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {t('features.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                {t('features.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">🔬</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {t('features.technology.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('features.technology.description')}
                </p>
                <Link
                  href="/technology"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  {t('features.technology.link')} →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {t('features.products.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('features.products.description')}
                </p>
                <Link
                  href="/products"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  {t('features.products.link')} →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">🏢</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {t('features.applications.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('features.applications.description')}
                </p>
                <Link
                  href="/applications"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  {t('features.applications.link')} →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">📞</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {t('features.contact.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('features.contact.description')}
                </p>
                <Link
                  href="/contact"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  {t('features.contact.link')} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <VideoSection
          title={t('video.title')}
          description={t('video.description')}
          showApplicationVideos={false}
        />
      </main>
    </>
  )
}