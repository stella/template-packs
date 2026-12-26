# General Legal converter

These packs store a v1 manifest inside each DOCX. The converter imports the
writer, discovery code, DOM library and types from a pinned Stella checkout.
The pack validator and index builder work without this checkout.

From the template-packs root, with a full clone of stella/stella at
`../stella`, prepare a sibling worktree. The revision comes from the same
constant the converter checks before loading the writer.

```sh
revision=$(bun -e 'import { revision } from "./scripts/convert/load-stella"; console.log(revision)')
git -C ../stella worktree add --detach "$PWD/../stella-v1" "$revision"
(cd ../stella-v1 && bun install --frozen-lockfile)
packs=$PWD
cd ../stella-v1/apps/api
cp -n .env.example .env
bun check --no-pretty --all --project="$packs/scripts/convert/tsconfig.v1.json"
bun "$packs/scripts/convert/check-v1.ts"
```

The check edits a paragraph and round-trips and fills the committed mutual NDA in
memory. To regenerate from a clone of General-Legal/legal-templates, stay
in the API directory and run the following command. Omit the slug to
regenerate all templates. Set `TEMPLATE_PACKS` to direct output elsewhere.

```sh
GENERAL_LEGAL_SRC=/absolute/path/to/legal-templates \
  bun "$packs/scripts/convert/general-legal.ts" mutual-nda
```
