import PropTypes from "prop-types";

export const SuggestionsAnchor = ({ fieldPath }) => (
  <div className="suggestions-anchor" data-suggestions-anchor={fieldPath} hidden />
);

SuggestionsAnchor.propTypes = {
  fieldPath: PropTypes.string.isRequired,
};
