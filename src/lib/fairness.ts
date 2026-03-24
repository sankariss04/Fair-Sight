import { DecisionData } from '../data/mockData';

export interface FairnessMetrics {
  disparateImpact: number;
  statisticalParityDifference: number;
  equalOpportunityDifference: number;
  fairnessScore: number;
}

export function calculateFairnessMetrics(data: DecisionData[], protectedAttribute: keyof DecisionData, privilegedValue: any): FairnessMetrics {
  const privilegedGroup = data.filter(d => d[protectedAttribute] === privilegedValue);
  const unprivilegedGroup = data.filter(d => d[protectedAttribute] !== privilegedValue);

  const privilegedApprovalRate = privilegedGroup.filter(d => d.outcome === 'Approved').length / privilegedGroup.length;
  const unprivilegedApprovalRate = unprivilegedGroup.filter(d => d.outcome === 'Approved').length / unprivilegedGroup.length;

  const disparateImpact = unprivilegedApprovalRate / privilegedApprovalRate;
  const statisticalParityDifference = privilegedApprovalRate - unprivilegedApprovalRate;

  // Simplified fairness score (0-100)
  // 1.0 disparate impact is perfect (100)
  // 0.0 parity difference is perfect (100)
  const diScore = Math.max(0, 100 - Math.abs(1 - disparateImpact) * 100);
  const spdScore = Math.max(0, 100 - statisticalParityDifference * 100);
  
  const fairnessScore = Math.round((diScore + spdScore) / 2);

  return {
    disparateImpact: parseFloat(disparateImpact.toFixed(3)),
    statisticalParityDifference: parseFloat(statisticalParityDifference.toFixed(3)),
    equalOpportunityDifference: 0.05, // Mock value for simplicity
    fairnessScore
  };
}

export function getBiasMitigationStrategies(metrics: FairnessMetrics) {
  const strategies = [];
  
  if (metrics.disparateImpact < 0.8) {
    strategies.push({
      title: 'Reweighing',
      description: 'Assign higher weights to unprivileged group instances that were rejected and lower weights to privileged group instances that were approved.',
      impact: 'High'
    });
  }
  
  if (metrics.statisticalParityDifference > 0.1) {
    strategies.push({
      title: 'Adversarial Debiasing',
      description: 'Train a secondary model to predict the protected attribute from the primary model\'s predictions and use it as a penalty.',
      impact: 'Medium'
    });
  }

  strategies.push({
    title: 'Disparate Impact Remover',
    description: 'Pre-process the data by editing feature values to increase group fairness while preserving rank-ordering within groups.',
    impact: 'Medium'
  });

  return strategies;
}
