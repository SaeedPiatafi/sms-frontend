// app/fee/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Download,
  Calculator,
  CreditCard,
  Banknote,
  Calendar,
  Shield,
  AlertCircle,
  CheckCircle,
  FileText,
  Printer,
  BookOpen,
  GraduationCap,
  Users,
  ArrowRight,
  HelpCircle,
  Info
} from 'lucide-react';

export default function FeePage() {
  const [selectedYear, setSelectedYear] = useState('2024-25');
  const [selectedInstallment, setSelectedInstallment] = useState('annual');

  const feeData = [
    { class: 'KG-I', admission: 15000, tuition: 6000, examination: 2000, library: 1000, sports: 1500, computer: 2000, total: 27500 },
    { class: 'KG-II', admission: 15000, tuition: 6000, examination: 2000, library: 1000, sports: 1500, computer: 2000, total: 27500 },
    { class: 'Class 1', admission: 20000, tuition: 7000, examination: 2500, library: 1200, sports: 1800, computer: 2500, total: 35000 },
    { class: 'Class 2', admission: 20000, tuition: 7000, examination: 2500, library: 1200, sports: 1800, computer: 2500, total: 35000 },
    { class: 'Class 3', admission: 22000, tuition: 7500, examination: 2800, library: 1500, sports: 2000, computer: 2800, total: 38600 },
    { class: 'Class 4', admission: 22000, tuition: 7500, examination: 2800, library: 1500, sports: 2000, computer: 2800, total: 38600 },
    { class: 'Class 5', admission: 25000, tuition: 8000, examination: 3000, library: 1800, sports: 2200, computer: 3200, total: 43200 },
    { class: 'Class 6', admission: 25000, tuition: 8500, examination: 3200, library: 2000, sports: 2500, computer: 3500, total: 45700 },
    { class: 'Class 7', admission: 28000, tuition: 9000, examination: 3500, library: 2200, sports: 2800, computer: 4000, total: 49500 },
    { class: 'Class 8', admission: 28000, tuition: 9500, examination: 3800, library: 2500, sports: 3000, computer: 4200, total: 52000 },
    { class: 'Class 9 (Science)', admission: 35000, tuition: 12000, examination: 5000, library: 3000, sports: 3500, computer: 5000, total: 63500 },
    { class: 'Class 9 (Arts)', admission: 32000, tuition: 10000, examination: 4500, library: 2800, sports: 3200, computer: 4500, total: 57000 },
    { class: 'Class 10', admission: 38000, tuition: 13000, examination: 5500, library: 3500, sports: 3800, computer: 5500, total: 69300 },
    { class: 'Class 11 (Pre-Medical)', admission: 40000, tuition: 15000, examination: 6000, library: 4000, sports: 4000, computer: 6000, total: 75000 },
    { class: 'Class 11 (Pre-Engineering)', admission: 40000, tuition: 15000, examination: 6000, library: 4000, sports: 4000, computer: 6000, total: 75000 },
    { class: 'Class 11 (Commerce)', admission: 35000, tuition: 12000, examination: 5000, library: 3500, sports: 3500, computer: 5000, total: 64000 },
    { class: 'Class 12 (Science)', admission: 42000, tuition: 16000, examination: 6500, library: 4500, sports: 4200, computer: 6500, total: 79700 },
    { class: 'Class 12 (Commerce)', admission: 38000, tuition: 13000, examination: 5500, library: 4000, sports: 3800, computer: 5500, total: 69800 },
  ];

  const feeBreakdown = [
    { item: 'Admission Fee', description: 'One-time fee for new admissions' },
    { item: 'Tuition Fee', description: 'Monthly fee for academic instruction' },
    { item: 'Examination Fee', description: 'Covers all term and annual exams' },
    { item: 'Library Fee', description: 'Access to digital and physical library' },
    { item: 'Sports Fee', description: 'Sports facilities and equipment' },
    { item: 'Computer Lab Fee', description: 'IT infrastructure and software' },
  ];

  const academicYears = ['2024-25', '2023-24', '2022-23'];
  const installmentOptions = ['annual', 'biannual', 'quarterly', 'monthly'];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateInstallment = (total: number, type: string) => {
    switch(type) {
      case 'annual': return total;
      case 'biannual': return Math.ceil(total / 2);
      case 'quarterly': return Math.ceil(total / 4);
      case 'monthly': return Math.ceil(total / 12);
      default: return total;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-4xl sm:text-6xl">💰</div>
          <div className="absolute bottom-10 right-10 text-4xl sm:text-6xl">📊</div>
          <div className="absolute top-1/2 left-1/4 text-4xl sm:text-6xl">🎓</div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
              <Calculator className="h-4 w-4 text-white" />
              <span className="text-sm font-semibold text-white">Fee Structure</span>
            </div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              IBA School Fee Structure
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              Transparent and comprehensive fee details for Academic Year 2024-25
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 sm:py-12 lg:py-16">
        {/* Quick Info Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Academic Year</div>
                <div className="text-xl font-bold text-gray-900">2024-25</div>
              </div>
            </div>
            <div className="text-sm text-gray-700">
              Fee structure valid from June 2024 to May 2025
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-r from-green-50 to-green-100 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600">
                <CreditCard className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Payment Options</div>
                <div className="text-xl font-bold text-gray-900">4 Installments</div>
              </div>
            </div>
            <div className="text-sm text-gray-700">
              Annual, Biannual, Quarterly & Monthly plans available
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-r from-amber-50 to-amber-100 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-600">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Security</div>
                <div className="text-xl font-bold text-gray-900">SSL Secured</div>
              </div>
            </div>
            <div className="text-sm text-gray-700">
              All online transactions are 100% secure
            </div>
          </div>
        </div>

        {/* Fee Table Section */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Detailed Fee Structure</h2>
              <p className="mt-1 text-gray-600">All amounts are in Pakistani Rupees (PKR)</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Academic Year:</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                  {academicYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Installment:</label>
                <select
                  value={selectedInstallment}
                  onChange={(e) => setSelectedInstallment(e.target.value)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                  {installmentOptions.map(option => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg sm:block">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Class
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Admission Fee
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Tuition Fee
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Examination Fee
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Library Fee
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Sports Fee
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Computer Fee
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                      {selectedInstallment === 'annual' ? 'Annual Total' : 
                       selectedInstallment === 'biannual' ? 'Per Installment (2)' :
                       selectedInstallment === 'quarterly' ? 'Per Installment (4)' : 'Monthly'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {feeData.map((fee, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-blue-50'}>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm font-semibold text-gray-900">{fee.class}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(fee.admission)}</div>
                        <div className="text-xs text-gray-500">One-time</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(fee.tuition)}</div>
                        <div className="text-xs text-gray-500">Monthly</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(fee.examination)}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(fee.library)}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(fee.sports)}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(fee.computer)}</div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="text-lg font-bold text-blue-700">
                          {formatCurrency(calculateInstallment(fee.total, selectedInstallment))}
                        </div>
                        {selectedInstallment !== 'annual' && (
                          <div className="text-xs text-gray-500">
                            Annual: {formatCurrency(fee.total)}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-4 sm:hidden">
            {feeData.map((fee, index) => (
              <div key={index} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">{fee.class}</h3>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-700">
                      {formatCurrency(calculateInstallment(fee.total, selectedInstallment))}
                    </div>
                    <div className="text-xs text-gray-500">
                      {selectedInstallment === 'annual' ? 'Annual' : 
                       selectedInstallment === 'biannual' ? 'Per Installment' :
                       selectedInstallment === 'quarterly' ? 'Quarterly' : 'Monthly'}
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-blue-50 p-2">
                    <div className="text-xs text-gray-600">Admission</div>
                    <div className="font-medium text-gray-900">{formatCurrency(fee.admission)}</div>
                  </div>
                  <div className="rounded-lg bg-green-50 p-2">
                    <div className="text-xs text-gray-600">Tuition</div>
                    <div className="font-medium text-gray-900">{formatCurrency(fee.tuition)}</div>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-2">
                    <div className="text-xs text-gray-600">Examination</div>
                    <div className="font-medium text-gray-900">{formatCurrency(fee.examination)}</div>
                  </div>
                  <div className="rounded-lg bg-purple-50 p-2">
                    <div className="text-xs text-gray-600">Library</div>
                    <div className="font-medium text-gray-900">{formatCurrency(fee.library)}</div>
                  </div>
                  <div className="rounded-lg bg-red-50 p-2">
                    <div className="text-xs text-gray-600">Sports</div>
                    <div className="font-medium text-gray-900">{formatCurrency(fee.sports)}</div>
                  </div>
                  <div className="rounded-lg bg-indigo-50 p-2">
                    <div className="text-xs text-gray-600">Computer</div>
                    <div className="font-medium text-gray-900">{formatCurrency(fee.computer)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 rounded-lg bg-gray-50 p-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-700">Admission Fee: One-time payment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-700">Tuition Fee: Monthly payment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-blue-700"></div>
              <span className="text-sm text-gray-700">Total Amount: Includes all charges</span>
            </div>
          </div>
        </div>

        {/* Additional Charges & Information */}
        <div className="grid gap-8 lg:grid-cols-3 mb-12 sm:mb-16 lg:mb-20">
          {/* Fee Breakdown */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Fee Breakdown & Descriptions</h2>
              </div>
              
              <div className="space-y-4">
                {feeBreakdown.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 rounded-lg border border-gray-200 p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                      <Info className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.item}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <div className="rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600">
                  <Banknote className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Payment Methods</h2>
              </div>
              
              <div className="space-y-4">
                <div className="rounded-lg bg-white p-4">
                  <div className="mb-2 font-medium text-gray-900">Online Payment</div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Credit/Debit Card
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Internet Banking
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Mobile Wallets
                    </li>
                  </ul>
                </div>
                
                <div className="rounded-lg bg-white p-4">
                  <div className="mb-2 font-medium text-gray-900">Bank Transfer</div>
                  <div className="text-sm text-gray-600">
                    Account Name: IBA School<br />
                    Bank: Habib Bank Limited<br />
                    Account #: 1234-5678901-2<br />
                    IBAN: PK00HABB1234567890123
                  </div>
                </div>
                
                <div className="rounded-lg bg-white p-4">
                  <div className="mb-2 font-medium text-gray-900">Cash Payment</div>
                  <div className="text-sm text-gray-600">
                    School Accounts Office<br />
                    Mon-Fri: 10AM-3PM<br />
                    Sat: 10AM-1PM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="rounded-xl bg-gradient-to-r from-amber-50 to-amber-100 p-6 sm:p-8 mb-12">
          <div className="mb-6 flex items-center gap-3">
            <AlertCircle className="h-6 w-6 text-amber-600" />
            <h2 className="text-xl font-bold text-gray-900">Important Information</h2>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <div className="mt-1 h-4 w-4 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">Late fee penalty: 2% per month after due date</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-1 h-4 w-4 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">Admission fee is non-refundable</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-1 h-4 w-4 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">Fee concession available for siblings (10%)</span>
              </li>
            </ul>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <div className="mt-1 h-4 w-4 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">School uniform and books are charged separately</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-1 h-4 w-4 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">Transport fee: Additional PKR 5,000-8,000 monthly</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-1 h-4 w-4 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">All fees are subject to 5% annual increase</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid gap-4 sm:grid-cols-3">
          <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 font-semibold text-white hover:from-blue-700 hover:to-blue-800">
            <Calculator className="h-5 w-5" />
            Fee Calculator
          </button>
          
          <button className="flex items-center justify-center gap-2 rounded-xl border border-blue-600 bg-white px-6 py-4 font-semibold text-blue-600 hover:bg-blue-50">
            <Download className="h-5 w-5" />
            Download Fee Chart
          </button>
          
          <Link
            href="/fee-payment"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 font-semibold text-white hover:from-green-700 hover:to-green-800"
          >
            <CreditCard className="h-5 w-5" />
            Pay Fees Online
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* FAQ Preview */}
        <div className="mt-12 rounded-xl bg-gradient-to-br from-gray-50 to-white p-6 shadow-lg">
          <div className="mb-6 text-center">
            <div className="mb-4 inline-flex items-center gap-2">
              <HelpCircle className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
            </div>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-4">
              <h3 className="font-semibold text-gray-900">Is the admission fee refundable?</h3>
              <p className="mt-1 text-sm text-gray-600">No, the admission fee is a one-time, non-refundable charge.</p>
            </div>
            
            <div className="rounded-lg bg-white p-4">
              <h3 className="font-semibold text-gray-900">Are there any hidden charges?</h3>
              <p className="mt-1 text-sm text-gray-600">No, all charges are clearly mentioned in the fee structure.</p>
            </div>
            
            <div className="rounded-lg bg-white p-4">
              <h3 className="font-semibold text-gray-900">Can I pay fees in installments?</h3>
              <p className="mt-1 text-sm text-gray-600">Yes, we offer annual, biannual, quarterly, and monthly plans.</p>
            </div>
            
            <div className="rounded-lg bg-white p-4">
              <h3 className="font-semibold text-gray-900">Is there a sibling discount?</h3>
              <p className="mt-1 text-sm text-gray-600">Yes, 10% discount on tuition fee for the second sibling.</p>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <Link
              href="/faq/fees"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              View all fee-related FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-6 text-center">
          <h3 className="mb-2 text-lg font-bold text-gray-900">Need Help with Fees?</h3>
          <p className="mb-4 text-gray-600">Our accounts office is here to assist you</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="tel:+911234567893" className="text-lg font-semibold text-blue-600 hover:text-blue-700">
              📞 +91 12345 67893
            </a>
            <span className="text-gray-400">|</span>
            <a href="mailto:accounts@ibaschool.edu" className="text-lg font-semibold text-blue-600 hover:text-blue-700">
              ✉️ accounts@ibaschool.edu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}