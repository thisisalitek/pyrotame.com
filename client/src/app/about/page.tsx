"use client"

import { Navigation } from '@/components/navigation'
import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            {/* Company Logo */}
            <div className="mb-8">
              <Image
                src="/img/logo.jpg"
                alt="Pyrotame Logo"
                width={200}
                height={200}
                className="mx-auto rounded-md shadow-lg"
                priority
              />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {t('about.title')} <span className="text-pyrotame-blue dark:text-pyrotame-orange">Pyrotame</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('about.story.title')}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  {t('about.story.paragraph1')}
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  {t('about.story.paragraph2')}
                </p>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pyrotame-blue dark:text-pyrotame-orange">2019</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.story.stats.founded')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pyrotame-blue dark:text-pyrotame-orange">50+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.story.stats.projects')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pyrotame-blue dark:text-pyrotame-orange">15+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.story.stats.countries')}</div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-pyrotame-blue to-blue-600 dark:from-pyrotame-orange dark:to-orange-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">{t('about.mission.title')}</h3>
                <p className="text-lg mb-6">
                  {t('about.mission.description')}
                </p>
                <h3 className="text-2xl font-bold mb-4">{t('about.mission.vision.title')}</h3>
                <p className="text-lg">
                  {t('about.mission.vision.description')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-pyrotame-blue dark:bg-pyrotame-orange">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              {t('about.cta.title')}
            </h2>
            <p className="text-xl text-blue-100 dark:text-orange-100 mb-8 max-w-3xl mx-auto">
              {t('about.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-white text-pyrotame-blue hover:bg-gray-100 dark:bg-gray-900 dark:text-pyrotame-orange dark:hover:bg-gray-800 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('about.cta.exploreProducts')}
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-pyrotame-blue dark:hover:text-pyrotame-orange px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('about.cta.contactUs')}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}