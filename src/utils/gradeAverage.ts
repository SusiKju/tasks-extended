/**
 * Notendurchschnitt eines Fachs: einfacher Mittelwert, jede Note zählt gleich
 * (beste.schule-Gewichtungen kennen wir nicht). Tendenzen („2+“, „3-“) zählen
 * als ganze Note. Was keine Schulnote 1–6 ist (z. B. „teilgenommen“), bleibt
 * außen vor; ohne lesbare Note → null.
 */
export function gradeAverage(values: string[]): number | null {
  const nums = values.flatMap((v) => {
    const m = /^\s*([1-6])\s*[+-]?\s*$/.exec(v);
    return m ? [Number(m[1])] : [];
  });
  return nums.length === 0 ? null : nums.reduce((sum, n) => sum + n, 0) / nums.length;
}

/** Zwei Nachkommastellen mit deutschem Komma, z. B. „2,33“. */
export function formatGradeAverage(average: number): string {
  return average.toFixed(2).replace('.', ',');
}
