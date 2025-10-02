import { Navigation } from '@/components/navigation'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About <span className="text-pyrotame-blue dark:text-pyrotame-orange">Pyrotame</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Pioneering the future of fire safety with revolutionary graphene-enhanced fire-resistant paint technology.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Based in New Jersey, USA, Pyrotame is a cutting-edge nanotechnology and graphene research & development company. Since 2019, we have been conducting advanced research in graphene and nanotechnology projects, revolutionizing the fire safety industry with breakthrough innovations.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Our fire-resistant paint technology withstands extreme temperatures up to 1500°C (2732°F) while maintaining the surface temperature of applied areas with minimal heat transfer. Several of our projects involve military applications and remain confidential for security reasons.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Today, we&apos;re proud to be at the forefront of next-generation fire protection, offering solutions that not only meet but exceed traditional fire safety standards while being environmentally responsible.
                </p>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pyrotame-blue dark:text-pyrotame-orange">2019</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Founded</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pyrotame-blue dark:text-pyrotame-orange">50+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pyrotame-blue dark:text-pyrotame-orange">15+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Countries</div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-pyrotame-blue to-blue-600 dark:from-pyrotame-orange dark:to-orange-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
                <p className="text-lg mb-6">
                  To protect lives and property through innovative fire-resistant technology that combines the extraordinary properties of graphene with practical, real-world applications.
                </p>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-lg">
                  A world where advanced fire protection is accessible, effective, and environmentally sustainable for everyone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                The principles that guide everything we do at Pyrotame.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">🔬</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Innovation
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Continuously pushing the boundaries of material science and fire protection technology.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">🛡️</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Safety First
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Prioritizing the protection of lives and property in everything we develop and deliver.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">🌱</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Sustainability
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Committed to environmentally responsible solutions that protect both people and planet.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-pyrotame-blue dark:bg-pyrotame-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">⭐</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Excellence
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Delivering the highest quality products and services that exceed customer expectations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing & Facilities */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                State-of-the-Art Manufacturing
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Our New Jersey facility houses cutting-edge equipment for graphene synthesis and paint formulation, ensuring consistent quality and safety standards.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-gray-600 dark:to-gray-700 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏭</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Clean Room Facility</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-600 dark:to-gray-700 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">⚗️</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Chemical Processing</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-gray-600 dark:to-gray-700 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🔬</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Quality Control Lab</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-gray-600 dark:to-gray-700 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📦</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Packaging & Storage</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  🏭 Clean Manufacturing
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  ISO-certified clean room environment for graphene synthesis and paint formulation with stringent quality controls.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  🔬 Advanced Research Labs
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  State-of-the-art laboratories equipped with electron microscopy, spectroscopy, and thermal analysis equipment.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  ♻️ Environmental Safety
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Environmentally responsible manufacturing with zero-waste initiatives and sustainable production practices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Expert Team
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Leading researchers and industry experts driving innovation in fire safety.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pyrotame-blue to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">R&D</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Research & Development
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  PhD-level materials scientists and chemical engineers specializing in graphene applications
                </p>
                <span className="text-sm text-pyrotame-blue dark:text-pyrotame-orange">Materials Science • Chemical Engineering</span>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pyrotame-blue to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">QA</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Quality Assurance
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Fire safety experts and testing specialists ensuring compliance with international standards
                </p>
                <span className="text-sm text-pyrotame-blue dark:text-pyrotame-orange">Fire Safety • Testing & Compliance</span>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pyrotame-blue to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">APP</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Application Engineering
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Industry specialists providing technical support and custom solution development
                </p>
                <span className="text-sm text-pyrotame-blue dark:text-pyrotame-orange">Technical Support • Custom Solutions</span>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications & Awards */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Certifications & Recognition
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Industry recognition and compliance certifications.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Innovation Award
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Fire Safety Technology 2023
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  R&D Excellence
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Materials Science Institute
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  ISO Certified
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Quality Management System
                </p>
              </div>

              <div className="text-center">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Global Standards
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  International Compliance
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-pyrotame-blue dark:bg-pyrotame-orange">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Join Us in Shaping the Future of Fire Safety
            </h2>
            <p className="text-xl text-blue-100 dark:text-orange-100 mb-8 max-w-3xl mx-auto">
              Whether you&apos;re looking for innovative fire protection solutions or interested in partnering with us, we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-white text-pyrotame-blue hover:bg-gray-100 dark:bg-gray-900 dark:text-pyrotame-orange dark:hover:bg-gray-800 px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Explore Products
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-pyrotame-blue dark:hover:text-pyrotame-orange px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}