import { describe, expect, it } from 'vitest';
import { formatGradeAverage, gradeAverage } from '../gradeAverage';

describe('gradeAverage', () => {
  it('mittelt alle Noten gleich gewichtet', () => {
    expect(gradeAverage(['1', '2', '4'])).toBeCloseTo(7 / 3);
  });

  it('zählt Tendenzen als ganze Note', () => {
    expect(gradeAverage(['2+', '3-', ' 1 '])).toBe(2);
  });

  it('ignoriert Werte, die keine Schulnote sind', () => {
    expect(gradeAverage(['2', 'teilgenommen', '?', '0', '12'])).toBe(2);
  });

  it('liefert null ohne lesbare Note', () => {
    expect(gradeAverage([])).toBeNull();
    expect(gradeAverage(['?'])).toBeNull();
  });
});

describe('formatGradeAverage', () => {
  it('zeigt zwei Nachkommastellen mit Komma', () => {
    expect(formatGradeAverage(7 / 3)).toBe('2,33');
    expect(formatGradeAverage(2)).toBe('2,00');
  });
});
