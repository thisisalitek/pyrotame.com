"use client"

import { Navigation } from '@/components/navigation'
import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function TechnologyPage() {
  const { t } = useTranslation()

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {t('technology.header.title')} <span className="text-pyrotame-blue dark:text-pyrotame-orange"></span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('technology.header.description')}
            </p>
          </div>
        </section>

        {/* What is Graphene */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  {t('technology.graphene.title')}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  {t('technology.graphene.description')}
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mr-4">💎</span>
                    <span className="text-gray-700 dark:text-gray-300">{t('technology.graphene.properties.strength')}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mr-4">⚡</span>
                    <span className="text-gray-700 dark:text-gray-300">{t('technology.graphene.properties.conductivity')}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mr-4">🔬</span>
                    <span className="text-gray-700 dark:text-gray-300">{t('technology.graphene.properties.thickness')}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-pyrotame-blue to-blue-600 dark:from-pyrotame-orange dark:to-orange-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">{t('technology.graphene.properties.title')}</h3>
                <ul className="space-y-3">
                  <li>• {t('technology.graphene.properties.list.0')}</li>
                  <li>• {t('technology.graphene.properties.list.1')}</li>
                  <li>• {t('technology.graphene.properties.list.2')}</li>
                  <li>• {t('technology.graphene.properties.list.3')}</li>
                  <li>• {t('technology.graphene.properties.list.4')}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                {t('technology.howItWorks.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                {t('technology.howItWorks.description')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {t('technology.howItWorks.steps.integration.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.howItWorks.steps.integration.description')}
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {t('technology.howItWorks.steps.barrier.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.howItWorks.steps.barrier.description')}
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {t('technology.howItWorks.steps.protection.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.howItWorks.steps.protection.description')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                {t('technology.benefits.title')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🔥</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('technology.benefits.fireResistance.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.benefits.fireResistance.description')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">⏱️</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('technology.benefits.longLasting.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.benefits.longLasting.description')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('technology.benefits.environmental.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.benefits.environmental.description')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('technology.benefits.easyApplication.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('technology.benefits.easyApplication.description')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {t('technology.cta.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('technology.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('technology.cta.viewProducts')}
              </Link>
              <Link
                href="/contact"
                className="border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                {t('technology.cta.contactExperts')}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}