const ExamAssets = (() => {
  const version = document.querySelector('meta[name="exam-asset-version"]')?.content;

  function url(source, base = document.baseURI) {
    const target = new URL(source, base);
    if (version && /^https?:$/.test(target.protocol) && target.origin === new URL(base).origin) {
      target.searchParams.set('v', version);
    }
    return target.href;
  }

  return { version, url };
})();
