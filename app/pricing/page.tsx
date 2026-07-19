'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Check, 
  Sparkles, 
  ArrowLeft, 
  DollarSign, 
  CreditCard, 
  X, 
  CheckCircle,
  FileText,
  RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Pricing() {
  const { companies, verifyCompany } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [cardNumber, setCardNumber] = useState<string>('4242 •••• •••• 4242');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const plans = [
    {
      id: "FREE",
      name: "Standard Free",
      price: 0,
      description: "Ideal for early startups test-driving applicant screens.",
      features: [
        "Up to 3 active job postings",
        "Standard search filter listings",
        "Receive candidate applications PDF"
      ],
      cta: "Current Active Tier",
      color: "border-slate-200 dark:border-slate-800"
    },
    {
      id: "GROWTH",
      name: "Growth Plus",
      price: 99,
      description: "Best for scaling firms hiring multiple engineers monthly.",
      features: [
        "Unlimited active job postings",
        "AI Candidate Ranking compatibility metrics",
        "Direct bulk messaging queues",
        "Boosted Search placement priority"
      ],
      cta: "Upgrade to Growth",
      color: "border-primary ring-2 ring-primary/30"
    },
    {
      id: "ENTERPRISE",
      name: "Enterprise Prime",
      price: 299,
      description: "For corporate sourcing teams requiring customized parsing.",
      features: [
        "All Growth Plus items",
        "Dedicated account manager & 24/7 sync",
        "Public API access integration keys",
        "Custom ATS keyword matching matrices",
        "Featured banners on homepage search"
      ],
      cta: "Upgrade to Enterprise",
      color: "border-secondary ring-2 ring-secondary/30"
    }
  ];

  const openCheckout = (planId: string) => {
    if (planId === 'FREE') return;
    setSelectedPlan(planId);
    setCheckoutOpen(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutOpen(false);
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
      alert(`Subscription upgraded to ${selectedPlan}! Invoice issued with GST elements.`);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 text-left relative">
      <div className="bg-glow-blob top-10 left-1/3 w-80 h-80 bg-primary/10" />

      <div className="relative z-10 text-center max-w-xl mx-auto mb-16 space-y-3">
        <Link href="/dashboard" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Flexible Plans for <span className="text-gradient">Every Recruiter</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Unlock predictive scoring filters, boost listings priority, and search candidates instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 items-stretch">
        {plans.map((p) => (
          <div 
            key={p.id}
            className={`glass-card p-6 sm:p-8 rounded-3xl border flex flex-col justify-between ${p.color}`}
          >
            <div>
              <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider block">{p.name}</span>
              <div className="mt-4 flex items-baseline text-slate-900 dark:text-white">
                <span className="text-3xl font-black">${p.price}</span>
                <span className="text-xs text-slate-500 ml-1">/ month</span>
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{p.description}</p>
              
              <ul className="mt-6 space-y-2.5 text-xs text-slate-700 dark:text-slate-350">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-success flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => openCheckout(p.id)}
              disabled={p.id === 'FREE'}
              className={`mt-8 w-full rounded-xl py-3 text-xs font-bold transition-all cursor-pointer ${
                p.id === 'FREE' 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default border border-slate-200 dark:border-slate-700' 
                  : 'bg-primary hover:bg-primary-dark text-white shadow-md shadow-primary/10'
              }`}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Stripe Payment Simulator Overlay */}
      {checkoutOpen && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 relative">
            <button 
              onClick={() => setCheckoutOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm sm:text-base font-extrabold text-slate-850 dark:text-white mb-4 flex items-center space-x-1.5">
              <CreditCard className="h-5 w-5 text-primary" />
              <span>Checkout: {selectedPlan === 'GROWTH' ? 'Growth Plus' : 'Enterprise Prime'}</span>
            </h3>

            <form onSubmit={handlePaymentSubmit} className="space-y-4 text-xs text-left">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Billing Details</label>
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-slate-500 border border-slate-100 dark:border-slate-850">
                  <p>Plan Amount: <b>${selectedPlan === 'GROWTH' ? '99.00' : '299.00'} / mo</b></p>
                  <p className="mt-1">Estimated CGST + SGST (18%): <b>${selectedPlan === 'GROWTH' ? '17.82' : '53.82'}</b></p>
                  <p className="mt-1 border-t border-slate-200 dark:border-slate-800 pt-1.5 font-bold text-slate-800 dark:text-white">
                    Total Charge: ${selectedPlan === 'GROWTH' ? '116.82' : '352.82'} / mo
                  </p>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Test Credit Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    defaultValue="12 / 29"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">CVC Code</label>
                  <input
                    type="text"
                    defaultValue="480"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 outline-none dark:text-white"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex-1 rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-semibold shadow-md cursor-pointer flex items-center justify-center space-x-1"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Authorizing...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>Complete Checkout</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
