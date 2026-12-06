const RateMenu = (() => {
  const colors = ['#91d9f7', '#f5be91', '#a5df9e', '#d4b8fa', '#f2aebd',
    '#8fdfce', '#f1d887', '#aebcfd', '#edb2ed', '#c9da91'];

  function bindOpen(select, onOpen) {
    select.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button === 0) onOpen();
    });
    select.addEventListener('pointerup', event => {
      if (event.pointerType !== 'mouse' && event.isPrimary && event.button === 0) onOpen();
    });
    select.addEventListener('keydown', event => {
      if ([' ', 'Enter', 'F4'].includes(event.key) || event.altKey && event.key === 'ArrowDown') onOpen();
    });
  }

  function create({ label, index, weights, level, onOpen, onChange }) {
    const item = document.createElement('div');
    item.className = 'rate-item';
    item.style.setProperty('--rate-color', colors[index % colors.length]);

    const choice = document.createElement('label');
    choice.className = 'rate-choice';
    const name = document.createElement('span');
    name.className = 'rate-name';
    name.textContent = label;
    const value = document.createElement('span');
    value.className = 'rate-value';
    value.setAttribute('aria-hidden', 'true');
    const select = document.createElement('select');
    select.setAttribute('aria-label', label + 'の出題率');
    for (const [index, weight] of weights.entries()) {
      select.add(new Option(weight + '倍', index));
    }

    function update(level) {
      select.value = level;
      value.textContent = select.selectedOptions[0].textContent;
      name.style.setProperty('--rate', level / (weights.length - 1));
    }
    bindOpen(select, onOpen);
    select.addEventListener('change', () => {
      const level = Number(select.value);
      update(level);
      onChange(level);
    });
    choice.append(name, value, select);
    item.append(choice);
    update(level);
    return { item, update };
  }

  return { bindOpen, create };
})();
