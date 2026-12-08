// ESLint 8 and its plugins expect require("minimatch") to be callable.
// Delegate all matching to the patched upstream implementation; no old matcher is bundled.
const patched = require("minimatch-patched");
function compatible(api) {
  const match = typeof api === "function" ? api : api.minimatch;
  const matcher = (...args) => match(...args);
  Object.assign(matcher, api);
  // glob 7 consumes the old segment metadata and String.match interface.
  // Upstream 11 uses Matcher objects; delegate their matching to patched test().
  matcher.Minimatch = class extends api.Minimatch {
    constructor(pattern, options) {
      super(pattern, options);
      for (const row of this.set) for (const segment of row) {
        if (segment && typeof segment === "object" && typeof segment.test === "function") {
          segment._glob = segment.pattern;
          segment[Symbol.match] = (value) => segment.test(value) ? [value] : null;
        }
      }
    }
  };
  matcher.defaults = (options) => compatible(api.defaults(options));
  return matcher;
}
module.exports = compatible(patched);
