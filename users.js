// users_section активная кнопка при загрузке страницы
const section1 = document.getElementById('section1');
    const section2 = document.getElementById('section2');
    const section3 = document.getElementById('section3');

    // Добавляем класс "active" кнопке one при загрузке страницы
    window.addEventListener('load', function() {
      section1.classList.add('active');
    });

    // Добавляем обработчики кликов для переключения класса "active"
    function handleClick(event) {
      // Сначала убираем класс "active" со всех кнопок
      section1.classList.remove('active');
      section2.classList.remove('active');
      section3.classList.remove('active');

      // Добавляем класс "active" к нажатой кнопке
      event.target.classList.add('active');
    }

    section1.addEventListener('click', handleClick);
    section2.addEventListener('click', handleClick);
    section3.addEventListener('click', handleClick);








// info User-setting открывает профиль клиента

// openBtn.addEventListener('click', function() {
//       myElement.classList.remove('close'); // Удаляем класс 'close'
//     });

//     closeBtn.addEventListener('click', function() {
//       myElement.classList.add('close'); // Добавляем класс 'close'
//     });


const openButtons = document.querySelectorAll('.user-change');
    const closeButtons = document.querySelectorAll('.setting-close');
    const myElement = document.getElementById('myElement');

    // Обработчик для кнопок "Open"
    openButtons.forEach(button => {  // Перебираем все кнопки с классом "open-button"
        button.addEventListener('click', function() {
            myElement.classList.remove('close'); // Показываем элемент
        });
    });

    // Обработчик для кнопок "Close"
    closeButtons.forEach(button => { // Перебираем все кнопки с классом "close-button"
        button.addEventListener('click', function() {
            myElement.classList.add('close');  // Скрываем элемент
        });
    });


    // переключение фона
const checkbox = document.getElementById('switch__input');

    checkbox.addEventListener('change', function() { // Используем function(){} вместо =>
      document.body.classList.toggle('dark-theme');
    });




// ----------Фунция Выбрать все в таблице--------------


const selectAllCheckbox = document.getElementById('selectAll');
    const userCheckboxes = document.querySelectorAll('.userCheckbox');

    selectAllCheckbox.addEventListener('change', function() {
      const isChecked = this.checked;  //  Получаем состояние чекбокса "Выбрать все"
      userCheckboxes.forEach(checkbox => {
        checkbox.checked = isChecked;  //  Устанавливаем состояние каждого чекбокса
      });
    });