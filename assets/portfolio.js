
    (() => {
      const choices = [...document.querySelectorAll('[data-language]')];
      const destinations = choices.map(choice => [choice, new URL(choice.href, location.href)]);
      function destination(base) {
        const url = new URL(base.href);
        url.search = location.search;
        url.searchParams.delete('lang');
        url.hash = location.hash;
        return url;
      }
      function updateLanguageLinks() {
        destinations.forEach(([choice, base]) => { choice.href = destination(base).href; });
      }
      const requested = new URL(location.href).searchParams.get('lang');
      if (requested === 'hu' || requested === 'en') {
        const target = destinations.find(([choice]) => choice.dataset.language === requested);
        if (target && requested !== document.documentElement.lang) {
          location.replace(destination(target[1]).href);
          return;
        }
      }
      updateLanguageLinks();
      window.addEventListener('hashchange', updateLanguageLinks);
      window.addEventListener('popstate', updateLanguageLinks);
    })();
  

    (() => {
      const dialog = document.getElementById('landlord-details');
      const trigger = document.querySelector('.project-details-trigger');
      if (!dialog || !trigger || typeof dialog.showModal !== 'function') {
        if (trigger) trigger.hidden = true;
        return;
      }
      trigger.addEventListener('click', () => {
        if (dialog.open) return;
        dialog.showModal();
        document.documentElement.classList.add('project-dialog-open');
      });
      dialog.querySelector('.project-dialog-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => {
        document.documentElement.classList.remove('project-dialog-open');
        trigger.focus({preventScroll:true});
      });
      dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      });
    })();
  