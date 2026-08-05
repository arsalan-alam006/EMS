// Temporary attrition prediction service with simulated ML model
// This generates predictions based on employee data with realistic variation

export const getAttritionPrediction = (employee) => {
  if (!employee) return null;

  // Calculate tenure in months
  const joinDate = new Date(employee.joinDate);
  const now = new Date();
  const tenureMonths = Math.floor((now - joinDate) / (1000 * 60 * 60 * 24 * 30));
  
  // Calculate various risk factors
  const salaryFactor = calculateSalaryFactor(employee.salary, employee.position);
  const tenureFactor = calculateTenureFactor(tenureMonths);
  const departmentFactor = calculateDepartmentFactor(employee.department?.name);
  
  // Generate employee-specific seed for consistent randomness
  const employeeSeed = (employee._id || employee.email || '').split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const randomVariation = ((employeeSeed % 30) - 15); // -15 to +15 range for consistency
  
  // Calculate overall probability (0-100)
  let probability = 40; // Start at 40 instead of 50 for more low-risk employees
  probability += salaryFactor;
  probability += tenureFactor;
  probability += departmentFactor;
  probability += randomVariation;
  
  // Clamp between 5 and 95
  probability = Math.max(5, Math.min(95, Math.round(probability)));
  
  // Determine risk level
  let riskLevel, riskDescription;
  if (probability >= 70) {
    riskLevel = 'high';
    riskDescription = 'Immediate action required - high flight risk';
  } else if (probability >= 40) {
    riskLevel = 'medium';
    riskDescription = 'Monitor closely - moderate retention concerns';
  } else {
    riskLevel = 'low';
    riskDescription = 'Low risk - employee appears engaged';
  }
  
  // Generate contributing factors
  const factors = generateFactors(employee, tenureMonths, salaryFactor, tenureFactor);
  
  // Generate recommendations
  const recommendations = generateRecommendations(riskLevel, factors);
  
  return {
    probability,
    riskLevel,
    riskDescription,
    factors,
    recommendations,
    predictedDate: calculatePredictedDate(probability),
    confidence: Math.round(75 + Math.random() * 15) // 75-90% confidence
  };
};

const calculateSalaryFactor = (salary, position) => {
  // Lower salary increases attrition risk
  const avgSalaries = {
    'Manager': 90000,
    'Senior': 80000,
    'Developer': 70000,
    'Designer': 65000,
    'default': 60000
  };
  
  let expectedSalary = avgSalaries.default;
  for (const [key, value] of Object.entries(avgSalaries)) {
    if (position?.toLowerCase().includes(key.toLowerCase())) {
      expectedSalary = value;
      break;
    }
  }
  
  const salaryRatio = salary / expectedSalary;
  
  if (salaryRatio < 0.8) return 15; // Underpaid - reduced from 20
  if (salaryRatio < 0.95) return 8; // Slightly underpaid - reduced from 10
  if (salaryRatio > 1.2) return -20; // Overpaid - increased from -15
  if (salaryRatio > 1.05) return -15; // Above average - new tier
  return -10; // Fair pay - changed from -5 to make neutral better
};

const calculateTenureFactor = (months) => {
  // Sweet spot is 12-48 months, very short or very long tenure increases risk
  if (months < 6) return 20; // Very new - reduced from 25
  if (months < 12) return 12; // New - reduced from 15
  if (months < 24) return -15; // Sweet spot - increased from -10
  if (months < 48) return -12; // Established - increased from -5
  if (months < 60) return 3; // Long tenure - reduced from 5
  return 12; // Very long tenure - reduced from 15
};

const calculateDepartmentFactor = (department) => {
  const departmentRisks = {
    'Engineering': -5, // Stable
    'Sales': 10, // High pressure
    'Marketing': 5, // Moderate
    'Operations': 0, // Average
    'IT': -5, // Stable
    'HR': -10, // Very stable
    'Finance': -5, // Stable
    'Support': 10, // High turnover
  };
  
  for (const [key, value] of Object.entries(departmentRisks)) {
    if (department?.includes(key)) {
      return value;
    }
  }
  return 0;
};

const generateFactors = (employee, tenureMonths, salaryFactor, tenureFactor) => {
  const factors = [];
  
  // Tenure factor
  if (tenureMonths < 12) {
    factors.push({
      name: 'Short Tenure',
      score: Math.min(85, 60 + (12 - tenureMonths) * 2),
      impact: 'negative',
      description: `Only ${tenureMonths} months with company - settling-in period`
    });
  } else if (tenureMonths > 60) {
    factors.push({
      name: 'Long Tenure',
      score: Math.min(75, 40 + (tenureMonths - 60) * 0.5),
      impact: 'negative',
      description: `${Math.floor(tenureMonths/12)} years - potential burnout concerns`
    });
  } else {
    factors.push({
      name: 'Stable Tenure',
      score: Math.min(80, 50 + tenureMonths * 0.5),
      impact: 'positive',
      description: `${Math.floor(tenureMonths/12)} years - well-established`
    });
  }
  
  // Salary factor
  const avgSalary = 70000;
  const salaryRatio = employee.salary / avgSalary;
  
  if (salaryRatio < 0.9) {
    factors.push({
      name: 'Compensation Concern',
      score: Math.min(90, 50 + (0.9 - salaryRatio) * 100),
      impact: 'negative',
      description: `Salary below market average - retention risk`
    });
  } else if (salaryRatio > 1.1) {
    factors.push({
      name: 'Competitive Salary',
      score: Math.min(85, 40 + (salaryRatio - 1.1) * 50),
      impact: 'positive',
      description: 'Above-market compensation - strong retention factor'
    });
  } else {
    factors.push({
      name: 'Fair Compensation',
      score: 55,
      impact: 'positive',
      description: 'Salary aligned with market standards'
    });
  }
  
  // Department engagement (simulated)
  const deptEngagement = 50 + Math.random() * 40;
  factors.push({
    name: 'Department Engagement',
    score: Math.round(deptEngagement),
    impact: deptEngagement > 65 ? 'positive' : 'negative',
    description: deptEngagement > 65 
      ? 'High team collaboration and satisfaction'
      : 'Lower department engagement metrics'
  });
  
  // Work-life balance (simulated based on role)
  const isHighPressure = employee.position?.toLowerCase().includes('manager') || 
                         employee.position?.toLowerCase().includes('lead');
  const workLifeScore = isHighPressure ? 45 + Math.random() * 30 : 60 + Math.random() * 30;
  factors.push({
    name: 'Work-Life Balance',
    score: Math.round(workLifeScore),
    impact: workLifeScore > 60 ? 'positive' : 'negative',
    description: workLifeScore > 60
      ? 'Good balance reported in surveys'
      : 'Potential stress and overtime concerns'
  });
  
  // Career growth (simulated)
  const growthScore = tenureMonths < 24 ? 65 + Math.random() * 25 : 45 + Math.random() * 30;
  factors.push({
    name: 'Career Growth',
    score: Math.round(growthScore),
    impact: growthScore > 60 ? 'positive' : 'negative',
    description: growthScore > 60
      ? 'Clear progression path identified'
      : 'Limited advancement opportunities perceived'
  });
  
  // Performance (simulated - generally positive)
  const performanceScore = 55 + Math.random() * 35;
  factors.push({
    name: 'Performance Rating',
    score: Math.round(performanceScore),
    impact: performanceScore > 70 ? 'positive' : 'neutral',
    description: performanceScore > 70
      ? 'Exceeds expectations consistently'
      : 'Meets expectations'
  });
  
  return factors;
};

const generateRecommendations = (riskLevel, factors) => {
  const recommendations = [];
  
  if (riskLevel === 'high') {
    recommendations.push('Schedule immediate one-on-one meeting to discuss concerns and career goals');
    recommendations.push('Review and adjust compensation package to match or exceed market rates');
    recommendations.push('Identify skill development opportunities and create personalized growth plan');
    recommendations.push('Consider flexible work arrangements or additional benefits');
    recommendations.push('Assign mentor or expand role responsibilities to increase engagement');
  } else if (riskLevel === 'medium') {
    recommendations.push('Conduct quarterly career development discussions');
    recommendations.push('Benchmark salary against market and adjust if needed');
    recommendations.push('Provide opportunities for skill enhancement and training');
    recommendations.push('Ensure workload is balanced and recognize contributions regularly');
    recommendations.push('Include in strategic projects to increase visibility and impact');
  } else {
    recommendations.push('Continue regular check-ins to maintain engagement');
    recommendations.push('Recognize and reward consistent performance');
    recommendations.push('Provide opportunities for mentoring junior team members');
    recommendations.push('Consider for leadership development programs');
    recommendations.push('Ensure competitive compensation during annual reviews');
  }
  
  // Add specific recommendations based on factors
  const salaryFactor = factors.find(f => f.name.includes('Compensation'));
  if (salaryFactor && salaryFactor.impact === 'negative') {
    recommendations.unshift('⚠️ URGENT: Address compensation gap - primary retention risk');
  }
  
  const tenureFactor = factors.find(f => f.name.includes('Tenure'));
  if (tenureFactor && tenureFactor.name === 'Short Tenure' && tenureFactor.impact === 'negative') {
    recommendations.push('Strengthen onboarding experience and buddy system');
  }
  
  return recommendations.slice(0, 6); // Return top 6 recommendations
};

const calculatePredictedDate = (probability) => {
  if (probability < 40) {
    return 'Not predicted within 2 years';
  } else if (probability < 60) {
    const months = Math.floor(12 + Math.random() * 12); // 12-24 months
    const date = new Date();
    date.setMonth(date.getMonth() + months);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  } else {
    const months = Math.floor(3 + Math.random() * 9); // 3-12 months
    const date = new Date();
    date.setMonth(date.getMonth() + months);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }
};

// Export for potential future use
export const getAttritionFactors = (employee) => {
  const prediction = getAttritionPrediction(employee);
  return prediction?.factors || [];
};

export const getAttritionStats = (employees) => {
  if (!employees || employees.length === 0) {
    return {
      highRisk: 0,
      mediumRisk: 0,
      lowRisk: 0,
      averageProbability: 0
    };
  }
  
  const predictions = employees.map(emp => getAttritionPrediction(emp));
  
  return {
    highRisk: predictions.filter(p => p.riskLevel === 'high').length,
    mediumRisk: predictions.filter(p => p.riskLevel === 'medium').length,
    lowRisk: predictions.filter(p => p.riskLevel === 'low').length,
    averageProbability: Math.round(
      predictions.reduce((sum, p) => sum + p.probability, 0) / predictions.length
    )
  };
};