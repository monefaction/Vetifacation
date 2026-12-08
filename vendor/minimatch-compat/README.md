# Patched matcher compatibility adapter

ESLint 8 and some existing plugins call `require("minimatch")(path, pattern)`.
Patched upstream minimatch 11.0.1 exports named functions instead. This small
adapter preserves the callable CommonJS interface while delegating every match,
parser, brace expansion, and defaults operation to upstream minimatch 11.0.1.
It contains no old matching implementation and does not suppress audit findings.
The upstream dependency is declared as the npm alias `minimatch-patched` and
remains in the package lock and npm audit tree.

Keep this directory in deployments: `npm ci` links the root dev dependency here.
The `$minimatch` override shares this adapter with existing lint tools. This is a
project-maintained compatibility layer; remove it when the lint stack no longer
requires the legacy callable interface. Its version is 1.0.0, not a claimed
upstream version. Validate changes with `npm run test:security-compat`, lint,
build, and both security audit commands. Node 22.x is required by this project.
