document.addEventListener('DOMContentLoaded', function() {
    // Все страницы с текстом
    const pages = [
        // Страница 1
        `На белом покрывале января`,
        
        // Страница 2
        `— Зачем вы прибыли в Порт-Роял, мистер Смит?<br>
        — Только не лги!<br>
        — Ну что ж, я признаюсь. Я намерен реквизировать корабль, набрать людей на Тортуге, чтобы вершить разбой на потребу моей чёрной душе.<br>
        — Я же сказал — не лгать!<br>
        — Кажется, он и не лжёт.<br>
        — Будь это правда, он бы нам не сказал.<br>
        — Только если б не знал, что истине вы не поверите.`,
        
        // Страница 3
        `— Но ты же обычно сбегал с поля боя!<br>
        — Вот и нет!<br>
        — Вот и да!<br>
        — Вот и нет!<br>
        — Вот и да! Сам знаешь об этом!<br>
        — Вот и нет! Клевета и ложь!<br>
        Просто я следовал благороднейшей из пиратских традиций.<br>
        Я полагаю, что сейчас нам следует поступить так же — завязать бой, а потом сбежать.`
    ];
    
    // Элементы DOM
    const pageContent = document.getElementById('page-content');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('prevBtn').nextElementSibling;
    
    let currentPage = 0; // Начинаем с 0 (первая страница)
    
    // Функция отображения текущей страницы
    function showPage(pageIndex) {
        pageContent.innerHTML = pages[pageIndex];
        updateButtons();
    }
    
    // Функция обновления состояния кнопок
    function updateButtons() {
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === pages.length - 1;
    }
    
    // Кнопка "Назад"
    prevBtn.addEventListener('click', function() {
        if (currentPage > 0) {
            currentPage--;
            showPage(currentPage);
        }
    });
    
    // Кнопка "Вперёд"
    nextBtn.addEventListener('click', function() {
        if (currentPage < pages.length - 1) {
            currentPage++;
            showPage(currentPage);
        }
    });
    
    // Управление клавиатурой
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft' && !prevBtn.disabled) {
            prevBtn.click();
        } else if (event.key === 'ArrowRight' && !nextBtn.disabled) {
            nextBtn.click();
        }
    });
    
    // Показываем первую страницу при загрузке
    showPage(0);
    
    // Для отладки
    console.log('Страницы загружены. Всего страниц:', pages.length);
});