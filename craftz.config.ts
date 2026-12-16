/** @prose
 * # Departures
 *
 * Where this repository departs from craftz's rules, as `craftz rules holds` says.
 */
export default {
  codeHealth: {
    complexity: { target: 20, over: { 20: 6, 40: 1 } },
    functionLoc: { target: 50, over: { 50: 19, 100: 5, 200: 1 } },
    depth: { target: 4, over: { 4: 0 } },
    params: { target: 4, over: { 4: 7 } },
    fileLoc: { target: 300, over: { 300: 1 } },
    fileImports: { target: 10, over: { 10: 2 } },
    cycleImports: { target: 0, over: { 0: 0 } },
  },
};
