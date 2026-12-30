#include "tree_sitter/parser.h"

#include <wctype.h>

/// An entry that is still being written has no end yet. This gives an empty token
/// before the next one, which is `@`, letters, and `{` or `(` at the start of a line,
/// and before the end of the file. The parser asks once for each open delimiter, and
/// ignores the token while it recovers from an error.
bool tree_sitter_bibtex_external_scanner_scan(void *payload, TSLexer *lexer,
                                              const bool *valid_symbols) {
  lexer->mark_end(lexer);
  lexer->result_symbol = 0;

  bool is_new_line = false;
  for (; iswspace(lexer->lookahead); lexer->advance(lexer, true)) {
    is_new_line |= lexer->lookahead == '\n';
  }
  if (lexer->eof(lexer)) {
    return true;
  }
  if (!is_new_line || lexer->lookahead != '@') {
    return false;
  }
  lexer->advance(lexer, false);
  if (!iswalpha(lexer->lookahead)) {
    return false;
  }
  while (iswalpha(lexer->lookahead)) {
    lexer->advance(lexer, false);
  }
  while (iswspace(lexer->lookahead)) {
    lexer->advance(lexer, false);
  }
  return lexer->lookahead == '{' || lexer->lookahead == '(';
}

void *tree_sitter_bibtex_external_scanner_create(void) { return NULL; }
void tree_sitter_bibtex_external_scanner_destroy(void *payload) {}
unsigned tree_sitter_bibtex_external_scanner_serialize(void *payload,
                                                       char *buffer) {
  return 0;
}
void tree_sitter_bibtex_external_scanner_deserialize(void *payload,
                                                     const char *buffer,
                                                     unsigned length) {}
