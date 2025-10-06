"use client"

import { Navigation } from '@/components/navigation'
import { useTranslation } from '@/hooks/useTranslation'

export default function ContactPage() {
  const { t } = useTranslation()

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-pyrotame-blue dark:text-pyrotame-orange">{t('contact.header.title')}</span> {t('contact.header.subtitle')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('contact.header.description')}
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
                  {t('contact.form.title')}
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('contact.form.firstName')} *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder={t('contact.form.firstNamePlaceholder')}
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('contact.form.lastName')} *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder={t('contact.form.lastNamePlaceholder')}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder={t('contact.form.emailPlaceholder')}
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.form.company')}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder={t('contact.form.companyPlaceholder')}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder={t('contact.form.phonePlaceholder')}
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.form.subject')} *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">{t('contact.form.selectSubject')}</option>
                      <option value="product-inquiry">{t('contact.form.subjects.productInquiry')}</option>
                      <option value="technical-support">{t('contact.form.subjects.technicalSupport')}</option>
                      <option value="partnership">{t('contact.form.subjects.partnership')}</option>
                      <option value="quote-request">{t('contact.form.subjects.quoteRequest')}</option>
                      <option value="general">{t('contact.form.subjects.general')}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.form.message')} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pyrotame-blue dark:focus:ring-pyrotame-orange focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder={t('contact.form.messagePlaceholder')}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-pyrotame-blue hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    {t('contact.form.submitButton')}
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    {t('contact.info.title')}
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">📍</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {t('contact.info.address.title')}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          {t('contact.info.address.line1')}<br />
                          {t('contact.info.address.line2')}<br />
                          {t('contact.info.address.line3')}<br />
                          {t('contact.info.address.line4')}<br />
                          {t('contact.info.address.line5')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">📞</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {t('contact.info.phone.title')}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          {t('contact.info.phone.main')}: +1 (813) 590-2625<br />
                          {t('contact.info.phone.technical')}: +1 (813) 590-2625<br />
                          {t('contact.info.phone.sales')}: +1 (813) 590-2625
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">✉️</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {t('contact.info.email.title')}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          {t('contact.info.email.general')}: info@pyrotame.com<br />
                          {t('contact.info.email.sales')}: sales@pyrotame.com<br />
                          {t('contact.info.email.support')}: support@pyrotame.com<br />
                          {t('contact.info.email.technical')}: technical@pyrotame.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-pyrotame-blue dark:bg-pyrotame-orange p-2 rounded-lg">
                        <span className="text-white text-xl">🕒</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {t('contact.info.hours.title')}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          {t('contact.info.hours.weekdays')}: 8:00 AM - 6:00 PM<br />
                          {t('contact.info.hours.saturday')}: 9:00 AM - 2:00 PM<br />
                          {t('contact.info.hours.sunday')}: {t('contact.info.hours.closed')}<br />
                          <span className="text-sm">({t('contact.info.hours.timezone')})</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-3">
                    🚨 {t('contact.emergency.title')}
                  </h3>
                  <p className="text-red-700 dark:text-red-300 mb-2">
                    {t('contact.emergency.description')}
                  </p>
                  <p className="text-red-800 dark:text-red-200 font-semibold">
                    {t('contact.emergency.hotline')}: +1 (813) 590-2625
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                    {t('contact.emergency.note')}
                  </p>
                </div>

                {/* Response Time */}
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
                    📋 {t('contact.response.title')}
                  </h3>
                  <ul className="space-y-2 text-green-700 dark:text-green-300">
                    <li>• {t('contact.response.general')}: {t('contact.response.generalTime')}</li>
                    <li>• {t('contact.response.technical')}: {t('contact.response.technicalTime')}</li>
                    <li>• {t('contact.response.quote')}: {t('contact.response.quoteTime')}</li>
                    <li>• {t('contact.response.emergency')}: {t('contact.response.emergencyTime')}</li>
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
                {t('contact.location.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                {t('contact.location.description')}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3040.845!2d-74.6518!3d40.3428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3e6cf8f4a0001%3A0x1234567890abcdef!2s116%20Village%20Blvd%2C%20Princeton%2C%20NJ%2008540%2C%20USA!5e0!3m2!1sen!2sus!4v1633024800000!5m2!1sen!2sus"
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
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{t('contact.location.transport.driving')}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{t('contact.location.transport.drivingInfo')}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mb-2">🚊</div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{t('contact.location.transport.transit')}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{t('contact.location.transport.transitInfo')}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-pyrotame-blue dark:text-pyrotame-orange text-2xl mb-2">✈️</div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{t('contact.location.transport.airport')}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{t('contact.location.transport.airportInfo')}</p>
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
                {t('contact.faq.title')}
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                {t('contact.faq.description')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('contact.faq.q1.question')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('contact.faq.q1.answer')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('contact.faq.q2.question')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('contact.faq.q2.answer')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('contact.faq.q3.question')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('contact.faq.q3.answer')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t('contact.faq.q4.question')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('contact.faq.q4.answer')}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}