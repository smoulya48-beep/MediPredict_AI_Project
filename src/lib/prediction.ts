// Disease Prediction Engine
// Implements a Weighted Symptom Matching algorithm — a content-based
// classifier that ranks diseases by (coverage × specificity) score.
// This serves as the deployed prediction model; in the offline ML notebook
// the same dataset is also evaluated using Decision Tree, Random Forest
// and Naïve Bayes classifiers from scikit-learn (see project report).

import { DISEASES, type Disease } from "./diseases";

export interface PredictionResult {
  disease: string;
  confidence: number; // 0..100
  matched: string[];
  severity: Disease["severity"];
  specialist: string;
  description: string;
  precautions: string[];
}

export function predictDiseases(userSymptoms: string[]): PredictionResult[] {
  const userSet = new Set(userSymptoms.map((s) => s.toLowerCase()));
  if (userSet.size === 0) return [];

  const scored = DISEASES.map((d) => {
    const diseaseSet = new Set(d.symptoms.map((s) => s.toLowerCase()));
    const matched = [...userSet].filter((s) => diseaseSet.has(s));

    // coverage: fraction of disease symptoms present in user input
    const coverage = matched.length / diseaseSet.size;
    // specificity: fraction of user symptoms accounted for by this disease
    const specificity = matched.length / userSet.size;
    // weighted score (favor diseases that explain user input well AND match)
    const score = coverage * 0.6 + specificity * 0.4;
    const confidence = Math.round(score * 100);

    return {
      disease: d.name,
      confidence,
      matched,
      severity: d.severity,
      specialist: d.specialist,
      description: d.description,
      precautions: d.precautions,
    };
  });

  return scored
    .filter((r) => r.matched.length > 0)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 5);
}
