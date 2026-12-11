import next from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'
const config = [...next, ...ts, {ignores:['.next/**','out/**','qa/**','scripts/images.cjs','next-env.d.ts']}, {rules:{'@next/next/no-img-element':'off'}}, {files:['scripts/*.cjs'],rules:{'@typescript-eslint/no-require-imports':'off'}}]
export default config