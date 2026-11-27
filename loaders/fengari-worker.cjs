module.exports = function (source) {
  return source
    .replace(/typeof\s+process\b/g, '"undefined"')
    .replace(/\bwindow\b/g, 'globalThis');
};
