/**
 * Split a SQL migration file into individual statements.
 *
 * - Comment lines ("-- ...") are removed, but the statement that follows them is kept.
 *   (The old splitter dropped any chunk that began with a comment, which silently
 *   skipped most CREATE TABLE statements.)
 * - Semicolons inside '...' strings and $$ ... $$ (or $tag$ ... $tag$) bodies do not
 *   end a statement, so DO blocks and functions are sent to the database whole.
 */
export function splitSqlStatements(sql: string): string[] {
  const text = sql
    .split(/\r?\n/)
    .filter((line) => !line.trim().startsWith('--'))
    .join('\n')

  const statements: string[] = []
  let current = ''
  let inSingleQuote = false
  let dollarTag: string | null = null

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]

    if (dollarTag) {
      if (text.startsWith(dollarTag, i)) {
        current += dollarTag
        i += dollarTag.length - 1
        dollarTag = null
      } else {
        current += ch
      }
      continue
    }

    if (inSingleQuote) {
      current += ch
      if (ch === "'") inSingleQuote = false
      continue
    }

    if (ch === "'") {
      inSingleQuote = true
      current += ch
      continue
    }

    if (ch === '$') {
      const match = /^\$[A-Za-z_]*\$/.exec(text.slice(i))
      if (match) {
        dollarTag = match[0]
        current += dollarTag
        i += dollarTag.length - 1
        continue
      }
    }

    if (ch === ';') {
      if (current.trim()) statements.push(current.trim())
      current = ''
      continue
    }

    current += ch
  }

  if (current.trim()) statements.push(current.trim())
  return statements
}
