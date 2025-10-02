import { Navigation } from '@/components/navigation'

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">Contact</span> Our Experts
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Get in touch with our team to learn more about our fire-resistant paint solutions and how they can protect your property.
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Send us a Message
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Company/Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Enter your company name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Select a subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="technical-support">Technical Support</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="quote-request">Quote Request</option>
                      <option value="general">General Information</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Tell us about your project and requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-pyrotame-blue hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Get in Touch
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">📍</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Office Address
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Pyrotame Technologies Inc.<br />
                          1285 Research Drive<br />
                          Nanotechnology Center, Suite 201<br />
                          Princeton, NJ 08540<br />
                          United States
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">📞</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Phone Numbers
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Main Office: +1 (609) 258-7500<br />
                          Technical Support: +1 (609) 258-7501<br />
                          Sales Inquiries: +1 (609) 258-7502
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">✉️</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Email Addresses
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          General: info@pyrotame.com<br />
                          Sales: sales@pyrotame.com<br />
                          Support: support@pyrotame.com<br />
                          Technical: technical@pyrotame.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">🕒</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Business Hours
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          Monday - Friday: 8:00 AM - 6:00 PM<br />
                          Saturday: 9:00 AM - 2:00 PM<br />
                          Sunday: Closed<br />
                          <span className="text-sm">(Local Time Zone)</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-3">
                    🚨 Emergency Technical Support
                  </h3>
                  <p className="text-red-700 dark:text-red-300 mb-2">
                    For urgent technical issues or fire safety emergencies:
                  </p>
                  <p className="text-red-800 dark:text-red-200 font-semibold">
                    24/7 Emergency Hotline: +1 (609) 258-FIRE
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                    Available for critical situations only
                  </p>
                </div>

                {/* Response Time */}
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
                    📋 Response Times
                  </h3>
                  <ul className="space-y-2 text-green-700 dark:text-green-300">
                    <li>• General Inquiries: Within 24 hours</li>
                    <li>• Technical Questions: Within 4-8 hours</li>
                    <li>• Quote Requests: Within 2 business days</li>
                    <li>• Emergency Support: Immediate response</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Find Our Location
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Visit our state-of-the-art facility in Princeton, New Jersey
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3040.845!2d-74.6518!3d40.3428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3e6d6e32e55d5%3A0xa4c5e5c5b2a08!2sPrinceton%2C%20NJ%2008540%2C%20USA!5e0!3m2!1sen!2sus!4v1633024800000!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pyrotame Technologies Location"
                />
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mb-2">🚗</div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Driving</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Free parking available on-site</p>
                  </div>
                  <div className="text-center">
                    <div className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mb-2">🚊</div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Public Transit</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">NJ Transit accessible</p>
                  </div>
                  <div className="text-center">
                    <div className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mb-2">✈️</div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Airport</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">45 min from Newark Airport</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Quick answers to common questions about our products and services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  How does graphene improve fire resistance?
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Graphene&apos;s exceptional thermal conductivity and barrier properties create a protective layer that rapidly dissipates heat and prevents flame penetration, significantly improving fire resistance compared to traditional coatings.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  What certifications do your products have?
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Our products meet ASTM standards (E84, E119), are UL listed, and comply with international building codes. We also maintain ISO certifications for quality management.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  How long does the fire-resistant coating last?
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Our graphene-enhanced coatings are designed for long-term durability, typically lasting 10-15 years under normal conditions, with minimal maintenance required.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Can I apply the paint myself?
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  While our paints can be applied using standard techniques, we recommend professional application for optimal performance. We provide training and support for certified applicators.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}