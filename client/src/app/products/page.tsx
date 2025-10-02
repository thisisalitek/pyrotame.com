import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: "Pyrotame FR-100",
      description: "High-performance fire-resistant paint for residential applications with graphene technology",
      features: ["2-hour fire resistance", "Low VOC", "Easy application", "Multiple colors", "Up to 800°C protection"],
      applications: ["Residential buildings", "Small commercial spaces", "Interior walls"]
    },
    {
      id: 2,
      name: "Pyrotame FR-200 Pro",
      description: "Professional-grade fire-resistant coating for commercial use with enhanced graphene formula",
      features: ["4-hour fire resistance", "Extreme durability", "Weather resistant", "Industrial grade", "Up to 1200°C protection"],
      applications: ["Commercial buildings", "Industrial facilities", "Public infrastructure"]
    },
    {
      id: 3,
      name: "Pyrotame FR-300 Industrial",
      description: "Heavy-duty fire-resistant paint for extreme conditions - withstands up to 1500°C",
      features: ["6-hour fire resistance", "Chemical resistant", "1500°C temperature rated", "Long-lasting", "Minimal heat transfer"],
      applications: ["Industrial plants", "Chemical facilities", "High-risk environments", "Military applications"]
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
              Our <span className="text-pyrotame-blue dark:text-pyrotame-orange">Products</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover our comprehensive range of fire-resistant paint solutions, each designed with advanced graphene technology for maximum protection up to 1500°C.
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
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                            <span className="text-pyrotame-blue dark:text-pyrotame-orange mr-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Applications:
                      </h4>
                      <ul className="space-y-1">
                        {product.applications.map((application, index) => (
                          <li key={index} className="text-gray-600 dark:text-gray-300 text-sm">
                            • {application}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex space-x-3">
                      <Link
                        href="/contact"
                        className="flex-1 bg-pyrotame-blue hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg font-semibold transition-colors"
                      >
                        Get Quote
                      </Link>
                      <Link
                        href="/technology"
                        className="flex-1 border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white text-center py-2 px-4 rounded-lg font-semibold transition-colors"
                      >
                        Learn More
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
              Powered by Graphene Technology
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              All our products are enhanced with revolutionary graphene technology, providing superior fire resistance and durability compared to traditional fire-resistant paints.
            </p>
            <Link
              href="/technology"
              className="inline-block bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Discover Our Technology
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}