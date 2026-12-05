import { useState } from 'react';
import Button from '../Button/Button';
import './ParticipantModal.css';

export default function ParticipantModal({ group, onOpenChats }) {
  const [isDrawn, setIsDrawn] = useState(group?.isDrawn || false);
  const [editingSelf, setEditingSelf] = useState(false);

  // Анкета текущего пользователя
  const [aboutMe, setAboutMe] = useState('');
  const [wishlist, setWishlist] = useState('');
  const [antiWishlist, setAntiWishlist] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  // Статусы подарков
  const [giftSent, setGiftSent] = useState(false);
  const [giftReceived, setGiftReceived] = useState(false);

  // Сворачиваемые ячейки подопечного
  const [openCell, setOpenCell] = useState('wish'); // 'about' | 'wish' | 'anti' | null

  // Всплывающие списки для организатора
  const [showMembersList, setShowMembersList] = useState(false);
  const [showProgressList, setShowProgressList] = useState(false);

  if (!group) return null;

  const isOrganizer = group.role === 'organizer';

  // Демо-данные подопечного после жеребьёвки (потом придут с GET /groups/:id/recipient)
  const recipient = {
    name: 'Мария К.',
    avatar: '',
    about: 'Люблю уютные вечера, настолки, книги и вкусный чай. Размер носков 38.',
    wishlist: 'Тёплый плед, набор листового чая улун, красивая кружка или свеча с ароматом хвои.',
    antiWishlist: 'Сладкое с орехами (аллергия), статуэтки-символы года и гели для душа.',
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setEditingSelf(false);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  // Общий блок анкеты о себе (бежевый темнее основного фона)
  const renderSelfForm = () => (
    <form className="darker-beige-box" onSubmit={handleSaveForm}>
      <h3 className="box-heading">Моя анкета и вишлист</h3>

      <label className="pm-label">
        Информация о себе (размеры, увлечения)
        <textarea
          rows="2"
          className="pm-textarea"
          placeholder="Расскажи немного о себе..."
          value={aboutMe}
          onChange={(e) => setAboutMe(e.target.value)}
        />
      </label>

      <label className="pm-label">
        Вишлист (что хочется получить, ссылки)
        <textarea
          rows="2"
          className="pm-textarea"
          placeholder="Напиши идеи подарков..."
          value={wishlist}
          onChange={(e) => setWishlist(e.target.value)}
        />
      </label>

      <label className="pm-label">
        Что точно НЕ надо дарить
        <textarea
          rows="2"
          className="pm-textarea"
          placeholder="Аллергии, нелюбимые вещи..."
          value={antiWishlist}
          onChange={(e) => setAntiWishlist(e.target.value)}
        />
      </label>

      <Button type="submit" variant="green">
        Сохранить анкету
      </Button>
      {savedNotice && <span className="saved-ok">Анкета сохранена!</span>}
    </form>
  );

  return (
    <div className="participant-view">
      {/* Верхняя табличка: название группы, даты и цена */}
      <div className="group-header-plaque">
        <h2 className="group-header-plaque__title">{group.title}</h2>
        <div className="group-header-plaque__meta">
          <span>📅 Вручение: {group.giftDate || group.drawDate}</span>
          <span>💰 Бюджет: {group.budget}</span>
        </div>
      </div>

      {/* РЕЖИМ ОРГАНИЗАТОРА ДО ЖЕРЕБЬЁВКИ */}
      {isOrganizer && !isDrawn && (
        <div className="org-pre-draw">
          <div className="members-strip-card">
            <span className="members-strip-label">
              Участники ({group.members?.length || 0}) — нажми, чтобы открыть список:
            </span>
            <button
              type="button"
              className="members-icons-row"
              onClick={() => setShowMembersList((v) => !v)}
            >
              {(group.members || []).map((m) => (
                <span key={m.id} className="mini-avatar-circle" title={m.name}>
                  {m.name.slice(0, 1)}
                </span>
              ))}
              <span className="mini-avatar-more">▼</span>
            </button>

            {showMembersList && (
              <div className="scrollable-popup-list">
                {(group.members || []).map((m) => (
                  <div key={m.id} className="popup-member-row">
                    <span className="mini-avatar-circle">{m.name.slice(0, 1)}</span>
                    <span>{m.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="text-link-btn"
            onClick={() => setEditingSelf((v) => !v)}
          >
            {editingSelf ? 'Скрыть мою анкету' : 'Заполнить / открыть анкету о себе'}
          </button>

          {editingSelf && renderSelfForm()}

          <Button variant="red" onClick={() => setIsDrawn(true)}>
            Запустить жеребьёвку 🎲
          </Button>
        </div>
      )}

      {/* РЕЖИМ УЧАСТНИКА ДО ЖЕРЕБЬЁВКИ */}
      {!isOrganizer && !isDrawn && (
        <div className="part-pre-draw">
          {renderSelfForm()}
          {/* Кнопка для быстрого теста перехода в состояние после жеребьёвки на демо */}
          <Button variant="cream" onClick={() => setIsDrawn(true)}>
            Посмотреть экран после жеребьёвки (демо)
          </Button>
        </div>
      )}

      {/* СОСТОЯНИЕ ПОСЛЕ ЖЕРЕБЬЁВКИ (ДЛЯ УЧАСТНИКА И ОРГАНИЗАТОРА) */}
      {isDrawn && (
        <div className="post-draw-box">
          {editingSelf ? (
            <>
              {renderSelfForm()}
              <Button variant="cream" onClick={() => setEditingSelf(false)}>
                Назад к подопечному
              </Button>
            </>
          ) : (
            <>
              <div className="recipient-card">
                <div className="recipient-top">
                  <div>
                    <span className="recipient-tag">Ваш подопечный</span>
                    <h3 className="recipient-name">{recipient.name}</h3>
                    <p className="recipient-subtitle">Информация об игроке</p>
                  </div>
                  <div className="recipient-avatar">
                    {recipient.avatar ? (
                      <img src={recipient.avatar} alt={recipient.name} />
                    ) : (
                      <span>🎁</span>
                    )}
                  </div>
                </div>

                {/* Сворачиваемые ячейки с информацией об игроке */}
                <div className="accordion-cells">
                  <div className="acc-cell">
                    <button
                      type="button"
                      className="acc-cell__head"
                      onClick={() => setOpenCell(openCell === 'about' ? null : 'about')}
                    >
                      <span>О себе</span>
                      <span>{openCell === 'about' ? '−' : '+'}</span>
                    </button>
                    {openCell === 'about' && (
                      <div className="acc-cell__body">{recipient.about}</div>
                    )}
                  </div>

                  <div className="acc-cell">
                    <button
                      type="button"
                      className="acc-cell__head"
                      onClick={() => setOpenCell(openCell === 'wish' ? null : 'wish')}
                    >
                      <span>Вишлист</span>
                      <span>{openCell === 'wish' ? '−' : '+'}</span>
                    </button>
                    {openCell === 'wish' && (
                      <div className="acc-cell__body">{recipient.wishlist}</div>
                    )}
                  </div>

                  <div className="acc-cell">
                    <button
                      type="button"
                      className="acc-cell__head"
                      onClick={() => setOpenCell(openCell === 'anti' ? null : 'anti')}
                    >
                      <span>Что точно не дарить</span>
                      <span>{openCell === 'anti' ? '−' : '+'}</span>
                    </button>
                    {openCell === 'anti' && (
                      <div className="acc-cell__body">{recipient.antiWishlist}</div>
                    )}
                  </div>
                </div>

                <Button variant="green" onClick={onOpenChats}>
                  Написать игроку
                </Button>
              </div>

              {/* 2 кнопки статусов снизу */}
              <div className="status-buttons-row">
                <Button
                  variant={giftSent ? 'green' : 'cream'}
                  onClick={() => setGiftSent((v) => !v)}
                >
                  {giftSent ? '✓ Подарок отправлен' : 'Подарок отправлен'}
                </Button>

                <Button
                  variant={giftReceived ? 'green' : 'cream'}
                  onClick={() => setGiftReceived((v) => !v)}
                >
                  {giftReceived ? '✓ Подарок получен' : 'Подарок получен'}
                </Button>
              </div>

              {/* Кнопка редактирования своей анкеты */}
              <Button variant="ghost" onClick={() => setEditingSelf(true)}>
                Редактировать анкету о себе
              </Button>

              {/* Дополнительная кнопка только для организатора: прогресс без раскрытия пар */}
              {isOrganizer && (
                <div className="org-progress-wrap">
                  <Button
                    variant="red"
                    onClick={() => setShowProgressList((v) => !v)}
                  >
                    Информация об игроках (статусы подарков)
                  </Button>

                  {showProgressList && (
                    <div className="scrollable-popup-list">
                      {(group.members || []).map((m, i) => (
                        <div key={m.id} className="popup-member-row">
                          <span>{m.name}</span>
                          <span className="progress-badges">
                            {i === 0 ? 'Отправил ✓' : 'Готовит'} •{' '}
                            {i === 1 ? 'Получил ✓' : 'Ожидает'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}