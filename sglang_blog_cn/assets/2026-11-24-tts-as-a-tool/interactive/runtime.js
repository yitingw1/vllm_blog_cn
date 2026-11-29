const r = window.React;
const make = (type, props, key) => {
  const p = props ? {...props} : {};
  if (key !== undefined) p.key = key;
  return r.createElement(type, p);
};
const j = { jsx: make, jsxs: make, Fragment: r.Fragment };
export { j, r };
