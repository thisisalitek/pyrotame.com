"use client"

import { Navigation } from '@/components/navigation'
import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function ProductsPage() {
  const { t } = useTranslation()

  const products = [
    {
      id: 1,
      name: t('products.fr100.name'),
      description: t('products.fr100.description'),
      price: t('products.fr100.price'),
      features: t('products.fr100.features')
    },
    {
      id: 2,
      name: t('products.fr200.name'),
      description: t('products.fr200.description'),
      price: t('products.fr200.price'),
      features: t('products.fr200.features')
    },
    {
      id: 3,
      name: t('products.fr300.name'),
      description: t('products.fr300.description'),
      price: t('products.fr300.price'),
      features: t('products.fr300.features')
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
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">{t('products.title')}</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {product.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Key Features:
                      </h4>
                      <ul className="space-y-2">
                        {Array.isArray(product.features) ? product.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="text-pyrotame-blue dark:text-pyrotame-orange mr-2">✓</span>
                            {feature}
                          </li>
                        )) : (
                          <li className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="text-pyrotame-blue dark:text-pyrotame-orange mr-2">✓</span>
                            {product.features}
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <div className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        {product.price}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Link
                        href="/contact"
                        className="flex-1 bg-pyrotame-blue hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg font-semibold transition-colors"
                      >
                        {t('products.getQuote')}
                      </Link>
                      <Link
                        href="/technology"
                        className="flex-1 border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white text-center py-2 px-4 rounded-lg font-semibold transition-colors"
                      >
                        {t('products.learnMore')}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {t('technology.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('technology.subtitle')}
            </p>
            <Link
              href="/technology"
              className="inline-block bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {t('common.learnMore')}
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}