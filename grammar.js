/**
 * @file BibTeX grammar for tree-sitter
 * @author Patrick Förster
 * @license MIT
 *
 * This is a modified version of the following grammar:
 * https://github.com/Aerijo/tree-sitter-bibtex/blob/master/grammar.js
 * It is adapted from the PEG grammar in https://github.com/aclements/biblib
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const IDENTIFIER = /[^\s"#%'(),={}0-9][^\s"#%'(),={}]*/;

// Without its closing delimiter, all that is open ends at the next entry; see
// src/scanner.c.
const end = ($, delimiter) =>
  choice(field("end", delimiter), $._missing_end);

const enclosed = ($, content) =>
  choice(seq("{", content, end($, "}")), seq("(", content, end($, ")")));

export default grammar({
  name: "bibtex",

  externals: ($) => [$._missing_end],

  extras: ($) => [/\s/, $.line_comment],

  rules: {
    document: ($) =>
      repeat(choice($.comment, $.preamble, $.string, $.entry, $.junk)),

    // Up to the next `@`, except for that of an email address. BibTeX has no comments
    // here, so there is an entry in `%@book{a}`.
    junk: ($) => /[^@\s]([^@]|[a-zA-Z0-9]@)*/,

    comment: ($) => /@comment/i,

    // Only for Biber, and only in an entry. The text of a value and that between
    // entries can have a `%`, so they come first.
    line_comment: ($) => token(prec(-1, /%[^\r\n]*/)),

    string_type: ($) => /@string/i,

    string: ($) =>
      seq(
        field("ty", $.string_type),
        enclosed(
          $,
          seq(field("name", $.identifier), "=", field("value", $.value)),
        ),
      ),

    preamble_type: ($) => /@preamble/i,

    preamble: ($) =>
      seq(field("ty", $.preamble_type), enclosed($, field("value", $.value))),

    entry_type: ($) => token(seq("@", IDENTIFIER)),

    entry: ($) =>
      seq(
        field("ty", $.entry_type),
        choice(
          seq(
            "{",
            optional(field("key", $.key_brace)),
            optional($._fields),
            end($, "}"),
          ),
          seq(
            "(",
            optional(field("key", $.key_paren)),
            optional($._fields),
            end($, ")"),
          ),
        ),
      ),

    key_brace: ($) => /[^,\s}%][^,\s}]*/,

    // The `)` is allowed
    key_paren: ($) => /[^,\s%][^,\s]*/,

    _fields: ($) => repeat1(seq(",", optional(field("field", $.field)))),

    // Without the rest while somebody is typing
    field: ($) =>
      seq(
        field("name", $.identifier),
        optional(seq("=", optional(field("value", $.value)))),
      ),

    identifier: ($) => IDENTIFIER,

    value: ($) => seq($.token, repeat(seq("#", $.token))),

    token: ($) =>
      choice(
        seq("{", optional($._text), end($, "}")),
        seq(
          '"',
          repeat(choice($._group, $.quote_word, $.command)),
          end($, '"'),
        ),
        $.number,
        $.identifier,
      ),

    number: ($) => /[0-9]+/,

    _text: ($) => repeat1(choice($._group, $.brace_word, $.command)),

    // Without the field, which would also be one of the token around it
    _group: ($) =>
      seq("{", optional($._text), choice("}", $._missing_end)),

    brace_word: ($) => /[^{}\\\s]+/,

    quote_word: ($) => /[^"{}\\\s]+/,

    command: ($) =>
      prec.right(seq(field("name", $.command_name), optional($._group))),

    command_name: ($) => /\\([^\r\n]|[@a-zA-Z]+\*?)?/,
  },
});
