import type { Day, Repo } from "./year";

// Statistiken räknas fram här, med rena funktioner:
// samma data in ger alltid samma svar ut.
//
// Startrepot räknar fram en enda sak: antalet bidrag. Resten skriver ni,
// till exempel den bästa dagen, den längsta sviten och det mest använda språket.

export function total(days: Day[]): number {
  return days.reduce((sum, day) => sum + day.count, 0);
}


export function activeDays(days: Day[]): number {
  return days.filter((day) => day.count > 0).length;
}

export function bestDay(days: Day[]): Day | null {
  if (days.length === 0) {
    return null;
  }

  return days.reduce((best, day) => (day.count > best.count ? day : best));
}

export function longestStreak(days: Day[]): number {
  let longest = 0;
  let current = 0;

  for (const day of days) {
    if (day.count > 0) {
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 0;
    }
  }

  return longest;
}

export function mostUsedLanguage(repos: Repo[]): string | null { // Finds the most-used language / Hittar det mest använda språket
  const commitsByLanguage = new Map<string, number>(); // Stores commits per language / Sparar commits per språk

  for (const repo of repos) { // Loops through repositories / Går igenom repon
    if (repo.language === null) { // Checks if language is missing / Kollar om språk saknas
      continue; // Skips this repository / Hoppar över detta repo
    }

    const currentCommits = commitsByLanguage.get(repo.language) ?? 0; // Gets existing count, or 0 / Hämtar befintligt antal, annars 0
    commitsByLanguage.set(repo.language, currentCommits + repo.commits); // Adds the repo's commits / Lägger till repots commits
  }

  let mostUsed: string | null = null; // Stores the leading language / Sparar språket som leder
  let highestCommitCount = 0; // Stores the highest commit count / Sparar högsta antal commits

  for (const [language, commits] of commitsByLanguage) { // Loops through language totals / Går igenom språkens totalsummor
    if (commits > highestCommitCount) { // Checks for a higher count / Kollar om antalet är högre
      mostUsed = language; // Updates the most-used language / Uppdaterar mest använda språket
      highestCommitCount = commits; // Updates the highest count / Uppdaterar högsta antalet
    }
  }

  return mostUsed; // Returns the language, or null / Returnerar språket eller null
}
