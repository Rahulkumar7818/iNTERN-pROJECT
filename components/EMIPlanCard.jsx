'use client';

export default function EMIPlanCard({ plan, isSelected, onSelect }) {
  const hasDiscount = plan.interest_rate === 0 || plan.interest_rate === '0.00';
  const hasCashback = plan.cashback_amount > 0;

  return (
    <div
      onClick={onSelect}
      className={`relative border-2 rounded-xl p-5 cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-lg scale-[1.02]'
          : 'border-gray-200 hover:border-primary/50 hover:shadow-md'
      } ${plan.is_popular ? 'ring-2 ring-primary/30' : ''}`}
    >
      {/* Popular Badge */}
      {plan.is_popular && (
        <div className="absolute -top-3 left-4 bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
          ⭐ MOST POPULAR
        </div>
      )}

      {/* Radio Button */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              isSelected ? 'border-primary bg-primary' : 'border-gray-300'
            }`}
          >
            {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
          </div>
        </div>

        <div className="flex-1">
          {/* Plan Name */}
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-gray-800 text-lg">
              {plan.plan_name || `${plan.tenure_months} Months EMI`}
            </h4>
            {hasDiscount && (
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
                0% Interest
              </span>
            )}
          </div>

          {/* Monthly Installment - Main Focus */}
          <div className="mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">
                ₹{parseFloat(plan.monthly_installment).toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-gray-600">/month</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">for {plan.tenure_months} months</p>
          </div>

          {/* Plan Details Grid */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <p className="text-xs text-gray-500">Total Amount</p>
              <p className="font-semibold text-gray-800">
                ₹{parseFloat(plan.total_amount).toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Interest Rate</p>
              <p className="font-semibold text-gray-800">
                {parseFloat(plan.interest_rate)}% p.a.
              </p>
            </div>
          </div>

          {/* Processing Fee */}
          {plan.processing_fee > 0 && (
            <div className="text-xs text-gray-600 mb-2">
              Processing fee: ₹{parseFloat(plan.processing_fee).toLocaleString('en-IN')}
            </div>
          )}

          {/* Cashback */}
          {hasCashback && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 mt-3">
              <div className="flex items-center gap-2">
                <span className="text-yellow-600 text-sm">🎁</span>
                <div>
                  <p className="text-sm font-semibold text-yellow-800">
                    ₹{parseFloat(plan.cashback_amount).toLocaleString('en-IN')} Cashback
                  </p>
                  {plan.cashback_description && (
                    <p className="text-xs text-yellow-700">{plan.cashback_description}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
