// L020-base-virtual: Virtual over base documents: base data and rules under one
// path, merged. Its row is in DESIGN.md "Leaves".
//
// Where base data and rules share a path, the document is the node's extent merged
// over the base document: at the top level the two objects merge key by key, and
// below that the virtual document wins whole. The evaluation core's lookup already
// merges this way (eval/eval/rules.js mergeDocs); this leaf registers that merge as
// the `merge` hook the design names.

import { defineHook } from '../core/registry.js';
import { mergeDocs } from './eval/rules.js';

defineHook('merge', mergeDocs);
