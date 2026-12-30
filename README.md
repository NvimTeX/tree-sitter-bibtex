# tree-sitter-bibtex

[![CI][ci]](https://github.com/NvimTeX/tree-sitter-bibtex/actions/workflows/ci.yml)
[![discord][discord]](https://discord.gg/w7nTvsVJhm)
[![matrix][matrix]](https://matrix.to/#/#tree-sitter-chat:matrix.org)
<!-- NOTE: uncomment these if you're publishing packages: -->
<!-- [![npm][npm]](https://www.npmjs.com/package/tree-sitter-bibtex) -->
<!-- [![crates][crates]](https://crates.io/crates/tree-sitter-bibtex) -->
<!-- [![pypi][pypi]](https://pypi.org/project/tree-sitter-bibtex/) -->
<!-- [![maven][maven]](https://central.sonatype.com/artifact/io.github.NvimTeX/tree-sitter-bibtex) -->

A Tree-sitter parser for BibTeX files.

This is a fork of
[latex-lsp/tree-sitter-bibtex](https://github.com/latex-lsp/tree-sitter-bibtex) by
Patrick Förster. The nodes are the same, with these changes:

- There can be blanks before the key of an entry, and there can be more than one comma
  between fields.
- Comments with `%` in an entry, which Biber knows, are the new node `line_comment`.
- Names of fields and strings can have letters that are not in ASCII.
- An entry that isn't finished yet ends at the next one, and a field can lack its value.
- The closing delimiters of entries, strings, preambles and values have the field `end`, so
  that a query can tell which ones aren't finished.
- Quotes can be in the argument of a command, and email addresses in the text between
  entries.
- The queries are those of nvim-treesitter for Neovim, with LaTeX in the values of fields.

## References

- [BibTeXing](https://mirrors.ctan.org/biblio/bibtex/base/btxdoc.pdf)
- [The `biblatex` package](https://mirrors.ctan.org/macros/latex/contrib/biblatex/doc/biblatex.pdf)

[ci]: https://img.shields.io/github/actions/workflow/status/NvimTeX/tree-sitter-bibtex/ci.yml?logo=github&label=CI
[discord]: https://img.shields.io/discord/1063097320771698699?logo=discord&label=discord
[matrix]: https://img.shields.io/matrix/tree-sitter-chat%3Amatrix.org?logo=matrix&label=matrix
[npm]: https://img.shields.io/npm/v/tree-sitter-bibtex?logo=npm
[crates]: https://img.shields.io/crates/v/tree-sitter-bibtex?logo=rust
[pypi]: https://img.shields.io/pypi/v/tree-sitter-bibtex?logo=pypi&logoColor=ffd242
[maven]: https://img.shields.io/maven-central/v/io.github.NvimTeX/tree-sitter-bibtex?logo=sonatype
