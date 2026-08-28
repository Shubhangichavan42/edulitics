import { College, CollegeBranch, Category, University, PredictionResult, LikelihoodLevel, OptionFormItem } from '../types';
import { MAHARASHTRA_COLLEGES } from '../data/collegesData';

export function getBranchCutoffForCategory(branch: CollegeBranch, category: Category, round: 1 | 2 | 3 = 2): number {
  const cutoffObj = round === 1 ? branch.round1Cutoff : round === 2 ? branch.round2Cutoff : branch.round3Cutoff;
  
  if (category === 'TFWS' && cutoffObj.TFWS) return cutoffObj.TFWS;
  if (category === 'EWS' && cutoffObj.EWS) return cutoffObj.EWS;
  if (category === 'OBC' && cutoffObj.OBC) return cutoffObj.OBC;
  if (category === 'SC' && cutoffObj.SC) return cutoffObj.SC;
  if (category === 'ST' && cutoffObj.ST) return cutoffObj.ST;
  if (category === 'SEBC' && cutoffObj.SEBC) return cutoffObj.SEBC;
  if (category === 'VJNT' && cutoffObj.VJNT) return cutoffObj.VJNT;
  
  return cutoffObj.OPEN;
}

export function predictAdmissionChance(
  candidatePercentile: number,
  category: Category,
  branch: CollegeBranch,
  college: College,
  _userUniversity?: University
): PredictionResult {
  const r1 = getBranchCutoffForCategory(branch, category, 1);
  const r2 = getBranchCutoffForCategory(branch, category, 2);
  const r3 = getBranchCutoffForCategory(branch, category, 3);
  
  // Use Round 2 as primary benchmark for realistic CAP allocation
  const benchmarkCutoff = r2;
  const diff = Number((candidatePercentile - benchmarkCutoff).toFixed(2));
  
  let likelihood: LikelihoodLevel = 'Target';
  let likelihoodScore = 70;
  let reason = '';
  
  if (diff >= 0.3) {
    likelihood = 'Safe';
    likelihoodScore = Math.min(99, Math.round(88 + diff * 8));
    reason = `High probability of allotment in CAP Round 1 or 2. Your ${candidatePercentile}%ile comfortably exceeds the ${benchmarkCutoff}%ile cutoff by +${diff.toFixed(2)}.`;
  } else if (diff >= -0.75) {
    likelihood = 'Target';
    likelihoodScore = Math.max(50, Math.round(70 + diff * 20));
    reason = `Competitive match. Your ${candidatePercentile}%ile is within striking distance of the ${benchmarkCutoff}%ile cutoff (diff: ${diff > 0 ? '+' : ''}${diff.toFixed(2)}). Strong chance across Round 2/3.`;
  } else {
    likelihood = 'Aspirational';
    likelihoodScore = Math.max(15, Math.round(40 + diff * 12));
    reason = `Ambitious dream choice. Your percentile is ${Math.abs(diff).toFixed(2)} below historical closing (${benchmarkCutoff}%ile). Ideal for top preference ordering without wasting safe seats.`;
  }

  return {
    college,
    branch,
    candidatePercentile,
    closingPercentile: benchmarkCutoff,
    round1Cutoff: r1,
    round2Cutoff: r2,
    round3Cutoff: r3,
    likelihood,
    likelihoodScore,
    diff,
    reason,
  };
}

export function generateFullPredictions(
  candidatePercentile: number,
  category: Category,
  userUniversity?: University,
  filterCity?: string,
  filterBranch?: string,
  filterAutonomy?: string
): PredictionResult[] {
  const results: PredictionResult[] = [];

  for (const college of MAHARASHTRA_COLLEGES) {
    if (filterCity && filterCity !== 'All' && college.city.toLowerCase() !== filterCity.toLowerCase()) {
      continue;
    }
    if (filterAutonomy && filterAutonomy !== 'All' && !college.autonomy.toLowerCase().includes(filterAutonomy.toLowerCase())) {
      continue;
    }

    for (const branch of college.branches) {
      if (filterBranch && filterBranch !== 'All') {
        const branchMatches = 
          branch.shortCode.toLowerCase() === filterBranch.toLowerCase() ||
          branch.name.toLowerCase().includes(filterBranch.toLowerCase());
        if (!branchMatches) continue;
      }

      const prediction = predictAdmissionChance(candidatePercentile, category, branch, college, userUniversity);
      results.push(prediction);
    }
  }

  // Sort descending by closing percentile
  return results.sort((a, b) => b.closingPercentile - a.closingPercentile);
}

export function formatChoiceCode(code: string): string {
  if (code.length === 9) {
    return `${code.slice(0, 4)} ${code.slice(4, 7)} ${code.slice(7)}`;
  }
  return code;
}

export function calculateOptionFormHealth(items: OptionFormItem[]) {
  if (items.length === 0) {
    return {
      safeCount: 0,
      targetCount: 0,
      aspirationalCount: 0,
      safePercentage: 0,
      targetPercentage: 0,
      aspirationalPercentage: 0,
      healthScore: 0,
      verdict: 'Empty Form',
      advice: 'Add at least 5-10 choices across Dream, Target, and Safe colleges.',
      warnings: ['No choices added yet.'],
    };
  }

  const safeCount = items.filter(i => i.likelihood === 'Safe').length;
  const targetCount = items.filter(i => i.likelihood === 'Target').length;
  const aspirationalCount = items.filter(i => i.likelihood === 'Aspirational').length;
  const total = items.length;

  const safePercentage = Math.round((safeCount / total) * 100);
  const targetPercentage = Math.round((targetCount / total) * 100);
  const aspirationalPercentage = Math.round((aspirationalCount / total) * 100);

  const warnings: string[] = [];

  if (safeCount === 0) {
    warnings.push('High Risk: No Safe backup colleges found. You risk missing CAP Round 1 allotment.');
  } else if (safeCount < 2 && total >= 5) {
    warnings.push('Low Backup: Consider adding 2-3 more safe options.');
  }

  if (aspirationalCount === 0) {
    warnings.push('Under-aiming: You have zero Dream / Aspirational choices at the top of your list.');
  }

  // Check if safe colleges appear before aspirational colleges
  let disordered = false;
  let seenSafe = false;
  for (const item of items) {
    if (item.likelihood === 'Safe') {
      seenSafe = true;
    }
    if (seenSafe && item.likelihood === 'Aspirational') {
      disordered = true;
      break;
    }
  }

  if (disordered) {
    warnings.push('Priority Warning: An Aspirational college is listed AFTER a Safe college. If the Safe choice is allotted first, the higher dream choice will be skipped by DTE algorithm.');
  }

  let healthScore = 80;
  if (safeCount >= 2 && aspirationalCount >= 2 && targetCount >= 2 && !disordered) {
    healthScore = 95;
  } else if (safeCount === 0) {
    healthScore = 45;
  } else if (disordered) {
    healthScore = 60;
  }

  let verdict = 'Excellent Balance';
  let advice = 'Your option form follows the Golden MHT-CET Strategy: Dream choices on top, realistic targets in middle, and secure backups at the bottom.';

  if (healthScore < 60) {
    verdict = 'Risky Distribution';
    advice = 'Rebalance your list to ensure you secure admission while keeping chances open for higher rounds.';
  } else if (healthScore < 85) {
    verdict = 'Good, Can Be Optimized';
    advice = 'Adjust the priority sequence so higher cutoff institutes are strictly placed above safer choices.';
  }

  return {
    safeCount,
    targetCount,
    aspirationalCount,
    safePercentage,
    targetPercentage,
    aspirationalPercentage,
    healthScore,
    verdict,
    advice,
    warnings,
  };
}
