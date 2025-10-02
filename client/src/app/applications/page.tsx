import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function ApplicationsPage() {
  const applications = [
    {
      title: "Residential Buildings",
      description: "Protect your home with advanced fire-resistant technology",
      features: [
        "Interior and exterior walls",
        "Escape routes and stairwells",
        "Garage and storage areas",
        "Kitchen and utility rooms"
      ],
      benefits: "Enhanced safety for families and valuable peace of mind"
    },
    {
      title: "Commercial Properties",
      description: "Comprehensive fire protection for business environments",
      features: [
        "Office buildings and complexes",
        "Retail stores and shopping centers",
        "Hotels and hospitality venues",
        "Educational institutions"
      ],
      benefits: "Compliance with fire safety regulations and reduced insurance costs"
    },
    {
      title: "Industrial Facilities",
      description: "Heavy-duty protection for demanding environments",
      features: [
        "Manufacturing plants",
        "Chemical processing facilities",
        "Warehouses and storage",
        "Power generation plants"
      ],
      benefits: "Maximum protection for high-value assets and operations"
    },
    {
      title: "Infrastructure",
      description: "Critical infrastructure protection and public safety",
      features: [
        "Tunnels and bridges",
        "Transportation hubs",
        "Government buildings",
        "Healthcare facilities"
      ],
      benefits: "Public safety and continuity of essential services"
    },
    {
      title: "Marine & Offshore",
      description: "Specialized protection for marine environments",
      features: [
        "Ships and vessels",
        "Offshore platforms",
        "Port facilities",
        "Marine structures"
      ],
      benefits: "Weather-resistant and salt-water tolerant protection"
    },
    {
      title: "Aviation & Aerospace",
      description: "High-performance coatings for aviation applications",
      features: [
        "Aircraft hangars",
        "Airport terminals",
        "Maintenance facilities",
        "Control towers"
      ],
      benefits: "Lightweight protection that meets aviation standards"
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
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">Applications</span> & Use Cases
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover how Pyrotame&apos;s graphene-enhanced fire-resistant paints provide protection across diverse industries and applications.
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
                        Key Benefits:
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

        {/* Industry Standards */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Industry Standards & Certifications
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Our products meet and exceed international fire safety standards and certifications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🏅</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  ASTM Standards
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Meets ASTM E84, E119, and other fire testing standards
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🔥</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  UL Listed
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  UL certified for fire resistance and safety performance
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  International
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Complies with international building codes and regulations
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Environmental
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Green building certified and environmentally compliant
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Success Stories
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Real-world applications and proven results across various industries.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  High-Rise Office Complex
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  A 40-story office building in downtown area upgraded their fire protection system with Pyrotame FR-200 Pro, resulting in a 30% reduction in insurance premiums and full compliance with updated fire safety regulations.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Commercial Project</span>
                  <span className="text-pyrotame-blue dark:text-pyrotame-orange font-semibold">4-hour fire rating achieved</span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Chemical Processing Plant
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Industrial facility implemented Pyrotame FR-300 Industrial throughout their processing areas, providing superior protection against chemical fires and extreme temperatures while maintaining operational efficiency.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Industrial Project</span>
                  <span className="text-pyrotame-blue dark:text-pyrotame-orange font-semibold">6-hour extreme protection</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Find the Right Solution for Your Application
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Our experts can help you determine the best fire-resistant paint solution for your specific application and requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-pyrotame-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Browse Products
              </Link>
              <Link
                href="/contact"
                className="border border-pyrotame-blue text-pyrotame-blue hover:bg-pyrotame-blue hover:text-white dark:border-pyrotame-orange dark:text-pyrotame-orange dark:hover:bg-pyrotame-orange dark:hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Consult Our Experts
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}