/** "a" or "an" for the word that follows ("an exhibition", "a flea market"). */
export function article(word: string): 'a' | 'an' {
  return /^[aeiou]/i.test(word.trim()) ? 'an' : 'a';
}
