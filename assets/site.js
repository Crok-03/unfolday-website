(() => {
  const root = document.documentElement;
  const url = new URL(window.location.href);
  const language = url.searchParams.get('lang') === 'ru' ? 'ru' : 'en';

  root.lang = language;
  root.dataset.language = language;
  if (language === 'ru') document.title = root.dataset.titleRu;

  document.querySelectorAll('[data-language-choice]').forEach((link) => {
    const target = new URL(window.location.href);
    target.searchParams.delete('lang');
    if (link.dataset.languageChoice === 'ru') target.searchParams.set('lang', 'ru');
    link.href = target.href;
    if (link.dataset.languageChoice === language) link.setAttribute('aria-current', 'true');
  });

  if (language === 'ru') {
    document.querySelectorAll('[data-local-page]').forEach((link) => {
      const target = new URL(link.getAttribute('href'), window.location.href);
      target.searchParams.set('lang', 'ru');
      link.href = target.href;
    });
  }
})();
