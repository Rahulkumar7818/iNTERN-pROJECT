'use client';

import { useState } from 'react';

export default function ProceedButton({ variant, selectedPlan, disabled }) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProceed = async () => {
    if (!selectedPlan || !variant) return;

    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      alert(`
🎉 Order Summary:

Product: ${variant.variant_name}
Price: ₹${variant.final_price.toLocaleString('en-IN')}

EMI Plan: ${selectedPlan.plan_name}
Monthly: ₹${parseFloat(selectedPlan.monthly_installment).toLocaleString('en-IN')}
Tenure: ${selectedPlan.tenure_months} months
Total: ₹${parseFloat(selectedPlan.total_amount).toLocaleString('en-IN')}

${selectedPlan.cashback_amount > 0 ? `💰 Cashback: ₹${parseFloat(selectedPlan.cashback_amount).toLocaleString('en-IN')}` : ''}

Proceeding to checkout...
      `);
      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
      <div className="max-w-7xl mx-auto">
        {selectedPlan ? (
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Summary */}
            <div className="flex-1 min-w-[200px]">
              <p className="text-sm text-gray-600">Monthly Payment</p>
              <p className="text-2xl font-bold text-primary">
                ₹{parseFloat(selectedPlan.monthly_installment).toLocaleString('en-IN')}
                <span className="text-sm text-gray-600 font-normal"> × {selectedPlan.tenure_months} months</span>
              </p>
              {selectedPlan.cashback_amount > 0 && (
                <p className="text-xs text-green-600 font-semibold mt-1">
                  + ₹{parseFloat(selectedPlan.cashback_amount).toLocaleString('en-IN')} cashback
                </p>
              )}
            </div>

            {/* Proceed Button */}
            <button
              onClick={handleProceed}
              disabled={disabled || isProcessing}
              className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                disabled || isProcessing
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-xl hover:scale-105'
              }`}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                'Proceed to Checkout →'
              )}
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-2">
            <p className="font-semibold">Select an EMI plan to continue</p>
          </div>
        )}
      </div>
    </div>
  );
}
