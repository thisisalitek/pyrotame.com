import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">Pyrotame</span>
              <span className="block text-2xl sm:text-3xl mt-2 text-gray-600 dark:text-gray-300">
                Fire-Resistant Paint Technology
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Revolutionary graphene-based fire-resistant coating technology that protects surfaces from extreme heat and flames.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View Products
              </Link>
              <Link
                href="/technology"
                className="border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Learn About Technology
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Why Choose Pyrotame?
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Advanced fire protection with cutting-edge graphene technology
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">🔬</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Advanced Technology
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Revolutionary graphene-based fire-resistant coating technology.
                </p>
                <Link
                  href="/technology"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  Learn More →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Quality Products
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Discover our range of fire-resistant paint solutions.
                </p>
                <Link
                  href="/products"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  View Products →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">🏢</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Wide Applications
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Learn about various applications and use cases.
                </p>
                <Link
                  href="/applications"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  Explore Applications →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-pyrotame-blue dark:text-pyrotame-orange text-3xl mb-4">📞</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Expert Support
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Get in touch with our team for more information.
                </p>
                <Link
                  href="/contact"
                  className="inline-block mt-4 text-pyrotame-blue dark:text-pyrotame-orange hover:underline"
                >
                  Contact Us →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                See Pyrotame in Action
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Watch our demonstration videos showcasing the effectiveness of our fire-resistant paint technology.
              </p>
            </div>

            {/* Fire Resistance Demonstrations */}
            <div className="mb-16">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
                🔥 Fire Resistance Demonstrations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Pyrotame Fire Test - 1500°C Resistance"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">1500°C Fire Resistance Test</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Extreme temperature testing demonstration</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Surface Temperature Stability Test"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Surface Temperature Test</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Minimal heat transfer demonstration</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Pyrotame Application Process"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Application Process</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">How to apply Pyrotame coatings</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Long-term Durability Test"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Durability Testing</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Long-term performance evaluation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Applications */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
                🏗️ Real-World Applications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Industrial Facility Protection"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Industrial Applications</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Chemical plants and manufacturing facilities</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Residential Building Protection"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Residential Protection</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Home safety and family protection</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Commercial Building Applications"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Commercial Buildings</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Office complexes and retail spaces</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="300"
                    src="https://www.youtube.com/embed/2PuFyjAs7JA"
                    title="Infrastructure Protection Projects"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full"
                  />
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Infrastructure Projects</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Tunnels, bridges, and public buildings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}