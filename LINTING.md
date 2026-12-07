# Code style setup

Needs Node.js 20.19+, 22.13+ or 24+.

## One person does this once

1. Copy these files into the project root (including the hidden ones and `.vscode/`).
   If a file already exists, merge it instead of replacing it.
2. Install the tools:

       npm install --save-dev eslint @eslint/js globals eslint-config-prettier
       npm install --save-dev --save-exact prettier

3. Add the scripts:

       npm pkg set type=module
       npm pkg set scripts.lint="eslint ."
       npm pkg set scripts.lint:fix="eslint . --fix"
       npm pkg set scripts.format="prettier --write ."
       npm pkg set scripts.format:check="prettier --check ."

   `type=module` is for `import`/`export` projects. If your project uses `require`,
   skip that line and rename `eslint.config.js` to `eslint.config.mjs`.

4. Format the existing code in a separate commit, so it does not mix with feature work:

       npm run lint:fix
       npm run format

   Keep this order: Prettier tidies up what ESLint's auto-fix changed. Errors that
   cannot be auto-fixed are listed by `npm run lint`; fix those by hand.

5. Commit everything, including `package.json` and `package-lock.json`.

## Everyone else

Pull, run `npm install`, open the project in VS Code and accept the recommended extensions.

## Before opening a pull request

    npm run format:check
    npm run lint
