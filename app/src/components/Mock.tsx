// Макет личного кабинета в первом экране.
export default function Mock() {
  return (
    <div className="mock">
      <div className="window">
        <div className="win-bar">
          <div className="dots">
            <i />
            <i />
            <i />
          </div>
          <div className="url">school.ru/cabinet/lesson-07</div>
        </div>
        <div className="win-body">
          <aside className="side">
            <div className="course">
              <span className="ic">01</span> Продвинутый курс
            </div>
            <div className="progress">
              <div className="bar">
                <i />
              </div>
              <small>7 из 11 уроков</small>
            </div>
            <div className="lbl">Модуль 2 · Практика</div>
            <div className="lesson done">
              <span className="num">✓</span> Постановка задачи
            </div>
            <div className="lesson done">
              <span className="num">✓</span> Разбор ошибок
            </div>
            <div className="lesson now">
              <span className="num">7</span> Работа над проектом
            </div>
            <div className="lesson">
              <span className="num">8</span> Проверка результата
            </div>
            <div className="lesson">
              <span className="num">9</span> Финальная сборка
            </div>
            <div className="lbl">Модуль 3</div>
            <div className="lesson">
              <span className="num">10</span> Защита проекта
            </div>
          </aside>
          <div className="main">
            <div className="player">
              <div className="play" />
              <span className="time">14:32</span>
            </div>
            <div className="m-title">
              <h4>Урок 7. Работа над проектом</h4>
              <span>Модуль 2</span>
            </div>
            <div className="task">
              <span className="chk">✓</span>
              <div>
                <b>Задание проверено — 9 из 10</b>
                <small>Преподаватель оставил комментарий к работе</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="float f1">
        <span className="dot" />
        Доступ открыт
      </div>
      <div className="float f2">
        <span className="av">М</span>Разбор работы · сегодня
      </div>
    </div>
  )
}
