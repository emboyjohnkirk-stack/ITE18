# Currency Update Guide - Change $ to ₱

Replace all instances of `$` with `₱` in currency displays. The rates in mockData.ts have already been updated to PHP.

## Files to Update:

### 1. FindTutors.tsx (Line 166)
**FROM:** `<span>${service.rate}/hr</span>`
**TO:** `<span>₱{service.rate.toLocaleString()}/hr</span>`

### 2. MyServices.tsx (Line 118)
**FROM:** `<span>${service.rate}/hr</span>`
**TO:** `<span>₱{service.rate.toLocaleString()}/hr</span>`

### 3. BookingModal.tsx (Multiple lines)
**Line 196 FROM:** `<span>${service.rate}/hr × {duration} min = ${totalAmount.toFixed(2)}</span>`
**TO:** `<span>₱{service.rate.toLocaleString()}/hr × {duration} min = ₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>`

**Line 203 FROM:** `<strong>Total Amount:</strong> ${totalAmount.toFixed(2)}`
**TO:** `<strong>Total Amount:</strong> ₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`

**Line 280 FROM:** `<span className="text-gray-900 text-xl">${totalAmount.toFixed(2)}</span>`
**TO:** `<span className="text-gray-900 text-xl">₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>`

**Line 317 FROM:** `<span className="text-gray-900">${totalAmount.toFixed(2)}</span>`
**TO:** `<span className="text-gray-900">₱{totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>`

### 4. TutorDashboardHome.tsx (Line 81)
**FROM:** `<p className="text-gray-900 text-2xl">${earnings.toFixed(2)}</p>`
**TO:** `<p className="text-gray-900 text-2xl">₱{earnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

### 5. TutorSessions.tsx (Line 150)
**FROM:** `<p className="text-gray-900 mt-2">${payment.amount.toFixed(2)}</p>`
**TO:** `<p className="text-gray-900 mt-2">₱{payment.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

### 6. Earnings.tsx (Multiple lines)
**Line 56 FROM:** `<p className="text-3xl">${totalEarnings.toFixed(2)}</p>`
**TO:** `<p className="text-3xl">₱{totalEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

**Line 65 FROM:** `<p className="text-3xl">${thisMonthEarnings.toFixed(2)}</p>`
**TO:** `<p className="text-3xl">₱{thisMonthEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

**Line 74 FROM:** `<p className="text-3xl">${pendingEarnings.toFixed(2)}</p>`
**TO:** `<p className="text-3xl">₱{pendingEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

**Line 90 FROM:** `<p className="text-gray-900 text-2xl">${completedPayments.length > 0 ? (totalEarnings / completedPayments.length).toFixed(2) : '0.00'}</p>`
**TO:** `<p className="text-gray-900 text-2xl">₱{completedPayments.length > 0 ? (totalEarnings / completedPayments.length).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : '0.00'}</p>`

**Line 126 FROM:** `<p className="text-emerald-600">${monthTotal.toFixed(2)}</p>`
**TO:** `<p className="text-emerald-600">₱{monthTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

**Line 149 FROM:** `<p className="text-gray-900">${payment.amount.toFixed(2)}</p>`
**TO:** `<p className="text-gray-900">₱{payment.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

### 7. PaymentHistory.tsx (Multiple lines)
**Line 81 FROM:** `<p className="text-gray-900 text-2xl">${totalSpent.toFixed(2)}</p>`
**TO:** `<p className="text-gray-900 text-2xl">₱{totalSpent.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

**Line 93 FROM:** `<p className="text-gray-900 text-2xl">${pendingAmount.toFixed(2)}</p>`
**TO:** `<p className="text-gray-900 text-2xl">₱{pendingAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

**Line 201 FROM:** `<p className="text-gray-900">${payment.amount.toFixed(2)}</p>`
**TO:** `<p className="text-gray-900">₱{payment.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>`

### 8. CreateServiceModal.tsx (Around Line 125)
Find the "Rate per Hour ($)" label and change to "Rate per Hour (₱)"
Find placeholder/helper text mentioning "$" and change to "₱"

## Note:
The payment amounts in mockPayments still use the old values. These represent the payments already calculated based on the service rates, so they don't need to be changed since they're historical data in PHP pesos already (converted from the original USD rates).
