"use client"

import { Navigation } from '@/components/navigation'
import { VideoSection } from '@/components/video-section'
import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function ApplicationsPage() {
  const { t } = useTranslation()

  const applications = [
    {
      title: t('applications.categories.residential.title'),
      description: t('applications.categories.residential.description'),
      features: [
        t('applications.categories.residential.features.0'),
        t('applications.categories.residential.features.1'),
        t('applications.categories.residential.features.2'),
        t('applications.categories.residential.features.3')
      ],
      benefits: t('applications.categories.residential.benefits')
    },
    {
      title: t('applications.categories.commercial.title'),
      description: t('applications.categories.commercial.description'),
      features: [
        t('applications.categories.commercial.features.0'),
        t('applications.categories.commercial.features.1'),
        t('applications.categories.commercial.features.2'),
        t('applications.categories.commercial.features.3')
      ],
      benefits: t('applications.categories.commercial.benefits')
    },
    {
      title: t('applications.categories.industrial.title'),
      description: t('applications.categories.industrial.description'),
      features: [
        t('applications.categories.industrial.features.0'),
        t('applications.categories.industrial.features.1'),
        t('applications.categories.industrial.features.2'),
        t('applications.categories.industrial.features.3')
      ],
      benefits: t('applications.categories.industrial.benefits')
    },
    {
      title: t('applications.categories.infrastructure.title'),
      description: t('applications.categories.infrastructure.description'),
      features: [
        t('applications.categories.infrastructure.features.0'),
        t('applications.categories.infrastructure.features.1'),
        t('applications.categories.infrastructure.features.2'),
        t('applications.categories.infrastructure.features.3')
      ],
      benefits: t('applications.categories.infrastructure.benefits')
    },
    {
      title: t('applications.categories.marine.title'),
      description: t('applications.categories.marine.description'),
      features: [
        t('applications.categories.marine.features.0'),
        t('applications.categories.marine.features.1'),
        t('applications.categories.marine.features.2'),
        t('applications.categories.marine.features.3')
      ],
      benefits: t('applications.categories.marine.benefits')
    },
    {
      title: t('applications.categories.aviation.title'),
      description: t('applications.categories.aviation.description'),
      features: [
        t('applications.categories.aviation.features.0'),
        t('applications.categories.aviation.features.1'),
        t('applications.categories.aviation.features.2'),
        t('applications.categories.aviation.features.3')
      ],
      benefits: t('applications.categories.aviation.benefits')
    }
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">{t('applications.header.title')}</span> & {t('applications.header.subtitle')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('applications.header.description')}
            </p>
          </div>
        </section>

        {/* Applications Grid */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {applications.map((application, index) => (
                <div key={index} className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {application.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {application.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Applications:
                      </h4>
                      <ul className="space-y-2">
                        {application.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="text-pyrotame-blue dark:text-pyrotame-orange mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        {t('applications.benefits.title')}:
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {application.benefits}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                {t('applications.successStories.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                {t('applications.successStories.description')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {t('applications.successStories.case1.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t('applications.successStories.case1.description')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('applications.successStories.case1.type')}</span>
                  <span className="text-pyrotame-blue dark:text-pyrotame-orange font-semibold">{t('applications.successStories.case1.result')}</span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {t('applications.successStories.case2.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t('applications.successStories.case2.description')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{t('applications.successStories.case2.type')}</span>
                  <span className="text-pyrotame-blue dark:text-pyrotame-orange font-semibold">{t('applications.successStories.case2.result')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <VideoSection
          title={t('applications.video.title')}
          description={t('applications.video.description')}
          showApplicationVideos={true}
        />

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {t('applications.cta.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('applications.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('applications.cta.button1')}
              </Link>
              <Link
                href="/contact"
                className="border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('applications.cta.button2')}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}