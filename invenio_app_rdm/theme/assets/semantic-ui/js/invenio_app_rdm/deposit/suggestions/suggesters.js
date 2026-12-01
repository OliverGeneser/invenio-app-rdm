// Per-instance suggestion wiring. Upstream this hook is empty on purpose:
// NO backend and NO suggesters are registered by default. It is imported by
// the deposit bundle, and instances (e.g. zenodo-rdm) shadow it with their
// own copy — the same file-shadowing pattern as
// `overridableRegistry/mapping.js` — to register their suggestion backend
// and their suggesters.
//
// Suggestions are shown only when a backend is registered here AND
// APP_RDM_DEPOSIT_FORM_SUGGESTIONS_ENABLED is true for the request (it can be
// a callable, e.g. a permission check).
//
// The backend must follow the protocol documented on
// `registerSuggestionBackend` in `../../suggestions/registry.js`: in short,
// `POST trigger` answers either `{ suggestions: [{ field, value }] }` or
// `{ workflowId, streamUrl, workflowUrl }` for results computed in the
// background.
//
//   import {
//     isPdfFile,
//     registerSuggester,
//     registerSuggestionBackend,
//   } from "../../suggestions/registry";
//
//   registerSuggestionBackend({
//     trigger: (draftId) => `/uploads/${encodeURIComponent(draftId)}/suggestions`,
//     acceptsFile: isPdfFile,
//   });
//   registerSuggester({ field: "title", label: "Title" });
