import { ThyroidTests, DosageRecommendation } from '../types/medical';
import { DosageCalculator } from './calculators/dosageCalculator';
import { ConditionAnalyzer } from './analyzers/conditionAnalyzer';
import { APP_CONFIG } from '../config/app.config';

export class ThyroidDosagePredictor {
  static predictDosage(tests: ThyroidTests, age: number | null, weight?: number): DosageRecommendation | null {
    const tsh = tests.TSH;
    const ft4 = tests.FT4 || tests.T4;
    
    if (!tsh) {
      return null;
    }

    // Default weight if not provided (average adult weight)
    const patientWeight = weight || APP_CONFIG.medical.defaultWeight;

    // Hypothyroidism detection and dosage calculation
    if (tsh.value > 4.5) {
      return DosageCalculator.calculateHypothyroidDosage(tsh.value, ft4?.value, patientWeight, age);
    }
    
    // Hyperthyroidism detection
    if (tsh.value < 0.4) {
      return DosageCalculator.calculateHyperthyroidTreatment(tsh.value, ft4?.value);
    }

    // Normal range
    return {
      medication: 'No medication required',
      dosage: 0,
      unit: '',
      frequency: '',
      reasoning: 'TSH levels are within normal range. Continue monitoring.',
      severity: 'mild',
      followUpWeeks: APP_CONFIG.medical.defaultWeight
    };
  }

  static getThyroidCondition(tests: ThyroidTests): string {
    return ConditionAnalyzer.getThyroidCondition(tests);
  }

  static getDetailedAnalysis(tests: ThyroidTests) {
    return ConditionAnalyzer.getDetailedAnalysis(tests);
  }
}