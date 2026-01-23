// utils/flattenPayments.js
export function flattenPayments(pages: [] | undefined) {
    if (!pages || !Array.isArray(pages)) {
        return [];
    }
    return pages.flat();
  }
  export interface Payment {
    amount: number;
    created_at: number;
    email: string;
    contact: string;
    status: string;
  }

export function analyzePayments(payments: Payment[], startDate?: Date, endDate?: Date) {
  if (!payments || payments.length === 0) return null;

  // Filter payments by date range if provided
  const filteredPayments = startDate && endDate 
    ? payments.filter(p => {
        const paymentDate = new Date(p.created_at * 1000);
        return paymentDate >= startDate && paymentDate <= endDate;
      })
    : payments;

  const monthlyRevenue: { [key: string]: number } = {};
  const monthlyNewUsers: { [key: string]: number } = {};
  const monthlyRepeatUsers: { [key: string]: number } = {};
  const userPayments: { [key: string]: Payment[] } = {};
  const userFirstPayment: { [key: string]: Date } = {};

  // First pass: collect all user data from successful payments only
  payments.filter(p => p.status === 'captured').forEach(p => {
    // Use email as primary identifier, fallback to contact
    const userId = p.email || p.contact;
    if (!userId) return; // Skip if no identifier
    
    if (!userPayments[userId]) userPayments[userId] = [];
    userPayments[userId].push(p);

    const date = new Date(p.created_at * 1000);
    if (!userFirstPayment[userId] || date < userFirstPayment[userId]) {
      userFirstPayment[userId] = date;
    }
  });

  // Second pass: calculate metrics for filtered payments (only successful ones for revenue)
  const successfulFilteredPayments = filteredPayments.filter(p => p.status === 'captured');
  
  // Calculate monthly revenue from filtered successful payments
  successfulFilteredPayments.forEach(p => {
    const amountInRupees = p.amount / 100;
    const date = new Date(p.created_at * 1000);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (!monthlyRevenue[monthKey]) monthlyRevenue[monthKey] = 0;
    monthlyRevenue[monthKey] += amountInRupees;
  });

  // Calculate monthly new users (users whose first successful payment is in each month)
  Object.entries(userFirstPayment).forEach(([, firstDate]) => {
    const monthKey = `${firstDate.getFullYear()}-${String(firstDate.getMonth() + 1).padStart(2, '0')}`;
    
    if (!monthlyNewUsers[monthKey]) monthlyNewUsers[monthKey] = 0;
    monthlyNewUsers[monthKey]++;
  });

  // Calculate monthly repeat users (users with multiple successful payments in each month)
  Object.entries(userPayments).forEach(([, userPaymentsList]) => {
    // Group payments by month
    const monthlyPayments: { [key: string]: Payment[] } = {};
    
    userPaymentsList.forEach(p => {
      const date = new Date(p.created_at * 1000);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyPayments[monthKey]) monthlyPayments[monthKey] = [];
      monthlyPayments[monthKey].push(p);
    });

    // Count repeat users per month (users with >1 payment in that month)
    Object.entries(monthlyPayments).forEach(([monthKey, monthPayments]) => {
      if (monthPayments.length > 1) {
        if (!monthlyRepeatUsers[monthKey]) monthlyRepeatUsers[monthKey] = 0;
        monthlyRepeatUsers[monthKey]++;
      }
    });
  });

  // Calculate metrics
  const totalRevenue = successfulFilteredPayments.reduce((sum, p) => sum + (p.amount / 100), 0);
  const totalPayments = filteredPayments.length;
  const successfulPayments = filteredPayments.filter(p => p.status === 'captured').length;
  
  // Total active users (all users who have made successful payments till date)
  const totalActiveUsers = Object.keys(userPayments).length;
  
  // Calculate new and repeat users correctly
  const allUserIds = Object.keys(userPayments);
  const usersWithMultiplePayments = allUserIds.filter(userId => userPayments[userId].length > 1);
  const usersWithSinglePayment = allUserIds.filter(userId => userPayments[userId].length === 1);
  
  // New users in the period (users whose first successful payment is in this period)
  const newUsers = startDate && endDate 
    ? Object.values(userFirstPayment).filter(firstDate => 
        firstDate >= startDate && firstDate <= endDate
      ).length
    : usersWithSinglePayment.length; // Only single-payment users are "new" when looking at all time
  
  // Repeat users in the period (users with >1 successful payment in the period)
  const repeatUsers = startDate && endDate
    ? Object.values(userPayments).filter(userPaymentsList => {
        const successfulPaymentsInPeriod = userPaymentsList.filter(p => {
          const paymentDate = new Date(p.created_at * 1000);
          return paymentDate >= startDate && paymentDate <= endDate;
        });
        return successfulPaymentsInPeriod.length > 1;
      }).length
    : usersWithMultiplePayments.length;

  return {
    totalRevenue,
    totalPayments,
    successfulPayments,
    totalActiveUsers,
    newUsers,
    repeatUsers,
    monthlyRevenue,
    monthlyNewUsers,
    monthlyRepeatUsers,
  };
}
  