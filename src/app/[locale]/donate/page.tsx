"use client"

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Heart, Users, GraduationCap, Star, CreditCard, Smartphone, Building } from 'lucide-react'

const donationAmounts = [500, 1000, 2500, 5000, 10000, 25000]

const impactData = [
  {
    amount: 500,
    impact: "Provides books and study materials for one student for a semester"
  },
  {
    amount: 1000,
    impact: "Covers examination fees and certificates for multiple students"
  },
  {
    amount: 2500,
    impact: "Supports a student's educational expenses for one month"
  },
  {
    amount: 5000,
    impact: "Funds a partial scholarship for a deserving student"
  },
  {
    amount: 10000,
    impact: "Provides a full semester scholarship including tuition and materials"
  },
  {
    amount: 25000,
    impact: "Sponsors a complete academic year for a student in need"
  }
]

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Engineering Graduate",
    quote: "The scholarship changed my life. I was able to complete my engineering degree and now work at a top tech company.",
    year: "2019"
  },
  {
    name: "Rajesh Kumar",
    role: "Medical Student",
    quote: "Without this support, I couldn't have pursued my dream of becoming a doctor. Forever grateful!",
    year: "2020"
  },
  {
    name: "Anita Patel",
    role: "MBA Graduate",
    quote: "The foundation didn't just provide financial support, but also mentorship that guided my career.",
    year: "2021"
  }
]

export default function DonatePage() {
  const t = useTranslations('donate')
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [donationType, setDonationType] = useState('one-time')
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount(null)
  }

  const getCurrentAmount = () => {
    return selectedAmount || parseInt(customAmount) || 0
  }

  const getCurrentImpact = () => {
    const amount = getCurrentAmount()
    const impact = impactData.find(item => item.amount <= amount)
    return impact ? impact.impact : "Every contribution makes a difference in a student's life"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Heart className="h-12 w-12 text-red-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('title')}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Donation Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                  {t('donationForm.title')}
                </h2>
                <p className="text-gray-600">{t('donationForm.description')}</p>
              </div>

              <div className="space-y-6">
                {/* Donation Type */}
                <div>
                  <label className="block text-base font-semibold text-gray-700 mb-2">
                    {t('donationForm.donationType')}
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="one-time"
                        checked={donationType === 'one-time'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-2"
                      />
                      {t('donationForm.oneTime')}
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="monthly"
                        checked={donationType === 'monthly'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-2"
                      />
                      {t('donationForm.monthly')}
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="yearly"
                        checked={donationType === 'yearly'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-2"
                      />
                      {t('donationForm.yearly')}
                    </label>
                  </div>
                </div>

                {/* Amount Selection */}
                <div>
                  <label className="block text-base font-semibold text-gray-700 mb-2">
                    {t('donationForm.selectAmount')}
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {donationAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handleAmountSelect(amount)}
                        className={`h-12 px-4 py-2 rounded-md border font-medium transition-colors ${
                          selectedAmount === amount
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                        }`}
                      >
                        ₹{amount.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="custom-amount" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('donationForm.customAmount')}
                    </label>
                    <input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount in ₹"
                      value={customAmount}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Impact Display */}
                {getCurrentAmount() > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-800">{t('donationForm.yourImpact')}</span>
                    </div>
                    <p className="text-green-700">{getCurrentImpact()}</p>
                  </div>
                )}

                {/* Payment Method */}
                <div>
                  <label className="block text-base font-semibold text-gray-700 mb-2">
                    {t('donationForm.paymentMethod')}
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2"
                      />
                      <CreditCard className="h-4 w-4 mr-2" />
                      {t('donationForm.creditCard')}
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2"
                      />
                      <Smartphone className="h-4 w-4 mr-2" />
                      {t('donationForm.upi')}
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank"
                        checked={paymentMethod === 'bank'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2"
                      />
                      <Building className="h-4 w-4 mr-2" />
                      {t('donationForm.bankTransfer')}
                    </label>
                  </div>
                </div>

                {/* Donor Information */}
                <div className="space-y-4">
                  <label className="block text-base font-semibold text-gray-700">
                    {t('donationForm.donorInfo')}
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        {t('donationForm.fullName')}
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={donorInfo.name}
                        onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        {t('donationForm.email')}
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={donorInfo.email}
                        onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('donationForm.phone')}
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={donorInfo.phone}
                      onChange={(e) => setDonorInfo({...donorInfo, phone: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      {t('donationForm.message')}
                    </label>
                    <textarea
                      id="message"
                      placeholder={t('donationForm.messagePlaceholder')}
                      value={donorInfo.message}
                      onChange={(e) => setDonorInfo({...donorInfo, message: e.target.value})}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Donate Button */}
                <button 
                  className={`w-full py-3 px-6 rounded-md font-semibold text-lg transition-colors ${
                    getCurrentAmount() > 0
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={getCurrentAmount() === 0}
                >
                  {getCurrentAmount() > 0 
                    ? `${t('donationForm.donateNow')} ₹${getCurrentAmount().toLocaleString()}`
                    : t('donationForm.selectAmountFirst')
                  }
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Impact Stats */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                <Users className="h-5 w-5 text-blue-600" />
                {t('impact.title')}
              </h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">{t('impact.studentsHelped')}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">₹50L+</div>
                  <div className="text-sm text-gray-600">{t('impact.totalDonated')}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">95%</div>
                  <div className="text-sm text-gray-600">{t('impact.successRate')}</div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('testimonials.title')}</h3>
              <div className="space-y-4">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <p className="text-sm italic text-gray-600 mb-2">"{testimonial.quote}"</p>
                    <div className="text-xs">
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-gray-500">{testimonial.role} • {testimonial.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tax Benefits */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('taxBenefits.title')}</h3>
              <div className="space-y-2 text-sm">
                <p>{t('taxBenefits.section80G')}</p>
                <p>{t('taxBenefits.exemption')}</p>
                <p className="text-xs text-gray-500">{t('taxBenefits.disclaimer')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}