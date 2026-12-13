import { describe, expect, it } from 'vitest';
import { getStrand, STRANDS } from './topics';
import { getDisplayExamBoards, getExamBoardLabel } from './resources';

describe('the Further Maths strands', () => {
  it('are Core Pure, Optional Pure, Further Mechanics and Further Statistics, in that order', () => {
    expect(STRANDS.map((s) => [s.category, s.title, s.href])).toEqual([
      ['FM - Core Pure', 'Core Pure', '/further-maths/core-pure/'],
      ['FM - Optional Pure', 'Optional Pure', '/further-maths/optional-pure/'],
      ['FM - Further Mechanics', 'Further Mechanics', '/further-maths/further-mechanics/'],
      ['FM - Further Statistics', 'Further Statistics', '/further-maths/further-statistics/'],
    ]);
  });

  it('give Optional Pure its sections in page order, its boards and its filter key', () => {
    const strand = getStrand('FM - Optional Pure')!;
    expect(strand.topics.map((t) => [t.id, t.topic, t.title, t.navLabel])).toEqual([
      ['miscellaneous-optional-pure', 'Miscellaneous Optional Pure', 'Miscellaneous Optional Pure', 'Misc Optional Pure'],
      ['further-calculus', 'Further Calculus', 'Further Calculus', 'Further Calculus'],
      ['differential-equations', 'Differential Equations', 'Differential Equations & Numerical Methods', 'Differential Equations'],
      ['conic-sections', 'Conic Sections', 'Conic Sections', 'Conic Sections'],
      ['vectors', 'Vectors', 'Vectors & Matrices', 'Vectors & Matrices'],
      ['groups', 'Groups', 'Groups', 'Groups'],
      ['number-theory', 'Number Theory', 'Number Theory', 'Number Theory'],
      ['recurrence-relations', 'Recurrence Relations', 'Recurrence Relations', 'Recurrence Relations'],
      ['surfaces', 'Surfaces', 'Surfaces & Partial Differentiation', 'Surfaces'],
    ]);
    expect(strand.boardStorageKey).toBe('fm-op-board-filter');
  });

  it('give Further Statistics its sections in page order, its boards and its filter key', () => {
    const strand = getStrand('FM - Further Statistics')!;
    expect(strand.topics.map((t) => [t.id, t.topic, t.title, t.navLabel])).toEqual([
      ['miscellaneous-statistics', 'Miscellaneous Statistics', 'Miscellaneous Statistics', 'Misc Statistics'],
      ['discrete-distributions', 'Discrete Distributions', 'Discrete Distributions', 'Discrete Distributions'],
      ['probability-generating-functions', 'Probability Generating Functions', 'Probability Generating Functions', 'Generating Functions'],
      ['continuous-distributions', 'Continuous Distributions', 'Continuous Distributions', 'Continuous Distributions'],
      ['combining-random-variables', 'Combining Random Variables', 'Combining Random Variables', 'Combining Variables'],
      ['hypothesis-tests', 'Hypothesis Tests', 'Hypothesis Tests & Confidence Intervals', 'Hypothesis Tests'],
      ['chi-squared-tests', 'Chi-Squared Tests', 'Chi-Squared Tests', 'Chi-Squared Tests'],
      ['non-parametric-tests', 'Non-Parametric Tests', 'Non-Parametric Tests', 'Non-Parametric Tests'],
      ['correlation-regression', 'Correlation & Regression', 'Correlation & Regression', 'Correlation & Regression'],
    ]);
    expect(strand.boards.map((b) => b.id)).toEqual([
      'edexcel-fs1',
      'edexcel-fs2',
      'aqa',
      'ocr-a',
      'ocr-mei-statistics-minor',
      'ocr-mei-statistics-major',
      'cie-9231',
    ]);
    expect(strand.boardStorageKey).toBe('fm-stats-board-filter');
  });

  it("label an Optional Pure board's pill", () => {
    expect(getExamBoardLabel('edexcel-fp1')).toBe('Edexcel FP1');
    expect(getExamBoardLabel('ocr-mei-extra-pure')).toBe('OCR MEI Extra Pure');
  });

  it("label a Further Statistics board's pill", () => {
    expect(getExamBoardLabel('edexcel-fs1')).toBe('Edexcel FS1');
    expect(getExamBoardLabel('edexcel-fs2')).toBe('Edexcel FS2');
    expect(getExamBoardLabel('ocr-mei-statistics-minor')).toBe('OCR MEI Stats Minor');
    expect(getExamBoardLabel('ocr-mei-statistics-major')).toBe('OCR MEI Stats Major');
  });
});

describe('the board pills', () => {
  it('show the OCR MEI Minor alone when a pack is on both the Minor and the Major', () => {
    expect(getDisplayExamBoards(['aqa', 'ocr-mei-mechanics-minor', 'ocr-mei-mechanics-major'])).toEqual([
      'aqa',
      'ocr-mei-mechanics-minor',
    ]);
    expect(getDisplayExamBoards(['aqa', 'ocr-mei-statistics-minor', 'ocr-mei-statistics-major'])).toEqual([
      'aqa',
      'ocr-mei-statistics-minor',
    ]);
  });

  it('keep a lone Major, and leave all-board packs without pills', () => {
    expect(getDisplayExamBoards(['ocr-mei-statistics-major'])).toEqual(['ocr-mei-statistics-major']);
    expect(getDisplayExamBoards(undefined)).toBeUndefined();
  });
});
