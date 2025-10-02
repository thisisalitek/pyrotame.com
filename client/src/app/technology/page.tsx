import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function TechnologyPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Graphene <span className="text-pyrotame-blue dark:text-pyrotame-orange">Technology</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Revolutionary fire-resistant coating technology powered by graphene - the wonder material of the 21st century.
            </p>
          </div>
        </section>

        {/* What is Graphene */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  What is Graphene?
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Graphene is a single layer of carbon atoms arranged in a hexagonal lattice. It&apos;s the thinnest material known to mankind, yet it&apos;s 200 times stronger than steel and conducts heat and electricity better than any other material.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mr-4">💎</span>
                    <span className="text-gray-700 dark:text-gray-300">200x stronger than steel</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mr-4">⚡</span>
                    <span className="text-gray-700 dark:text-gray-300">Superior thermal conductivity</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mr-4">🔬</span>
                    <span className="text-gray-700 dark:text-gray-300">Single atom thickness</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-pyrotame-blue to-blue-600 dark:from-pyrotame-orange dark:to-orange-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Graphene Properties</h3>
                <ul className="space-y-3">
                  <li>• Exceptional thermal resistance</li>
                  <li>• Outstanding mechanical strength</li>
                  <li>• Chemical inertness</li>
                  <li>• Excellent barrier properties</li>
                  <li>• Lightweight and flexible</li>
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
                How Pyrotame Technology Works
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Our proprietary process integrates graphene nanoparticles into our paint formulation, creating an unprecedented barrier against fire and heat up to 1500°C (2732°F) while maintaining minimal surface temperature transfer.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Graphene Integration
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  High-quality graphene nanoparticles are precisely integrated into our paint base using advanced dispersion technology.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Thermal Barrier Formation
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  When applied, the paint forms a protective thermal barrier that rapidly dissipates heat and prevents flame penetration.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Fire Protection
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  The graphene-enhanced coating provides superior fire resistance, maintaining structural integrity under extreme temperatures.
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
                Advantages of Graphene Technology
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🔥</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Extreme Fire Resistance
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Withstands temperatures up to 1500°C (2732°F) while keeping surface temperatures stable
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">⏱️</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Long-lasting Protection
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Durable coating that maintains effectiveness over time
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Environmentally Safe
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Low VOC and environmentally friendly formulation
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Easy Application
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Simple application process with professional results
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Experience the Future of Fire Protection?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover how our graphene-enhanced fire-resistant paints can protect your property with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Our Products
              </Link>
              <Link
                href="/contact"
                className="border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Our Experts
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}