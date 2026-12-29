// Кнопка-копировщик для блоков кода на страницах сайта (в стиле GitHub: "двойной квадратик"
// в правом верхнем углу блока; при наведении - подсказка, после копирования - галочка).
// Скрипт находит все блоки кода (<pre>) внутри .main-content. Каждый блок оборачивается
// в div.code-scroll - текст со скроллбаром прокручивается в пределах ширины БЕЗ правой
// полосы под кнопку (как на GitHub: ползунок не заезжает под значок). Кнопка живет
// на внешней обертке (.highlight) и при прокрутке остается в видимом углу блока.
// Зависимостей нет (только Clipboard API); без него кнопки просто не появляются.
document.addEventListener('DOMContentLoaded', function () {
  if (!navigator.clipboard || !navigator.clipboard.writeText) { return; }

  // Пиктограммы (двойной квадрат - "копировать", галочка - "скопировано")
  var ICON_COPY = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"/><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/></svg>';
  var ICON_OK = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>';

  document.querySelectorAll('.main-content pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code) { return; }

    // Внешняя обертка блока (не прокручивается) - на ней живет кнопка
    var host = pre.parentElement || pre;

    // "Окно" прокрутки: текст со скроллбаром занимает ширину без правой полосы под кнопку
    var wrap = document.createElement('div');
    wrap.className = 'code-scroll';
    host.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.innerHTML = ICON_COPY;
    btn.title = 'Скопировать код в буфер обмена';
    btn.setAttribute('aria-label', 'Скопировать код в буфер обмена');
    host.appendChild(btn);

    btn.addEventListener('click', function () {
      // Как на GitHub: без перевода строки в конце - иначе вставленная в командную
      // строку команда выполнится немедленно, не дожидаясь "Ввод".
      var text = code.innerText.replace(/\r?\n+$/, '');
      navigator.clipboard.writeText(text).then(function () {
        btn.innerHTML = ICON_OK;
        btn.classList.add('copied');
        btn.title = 'Скопировано';
        setTimeout(function () {
          btn.innerHTML = ICON_COPY;
          btn.classList.remove('copied');
          btn.title = 'Скопировать код в буфер обмена';
        }, 2000);
      }).catch(function () {
        btn.title = 'Не получилось скопировать';
        setTimeout(function () {
          btn.title = 'Скопировать код в буфер обмена';
        }, 2000);
      });
    });
  });
});
