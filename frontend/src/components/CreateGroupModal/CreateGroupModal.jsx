import { useState } from 'react';
import Button from '../Button/Button';
import './CreateGroupModal.css';

export default function CreateGroupModal({ onCreated, onClose }) {
  const [title, setTitle] = useState('');
  const [drawDate, setDrawDate] = useState('');
  const [giftDate, setGiftDate] = useState('');
  const [budget, setBudget] = useState('');
  const [maxMembers, setMaxMembers] = useState('10');
  const [createdGroup, setCreatedGroup] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = 'SANTA-' + Math.random().toString(36).substring(2, 6).toUpperCase();

    const newGroup = {
      id: 'g-' + Date.now(),
      title: title.trim(),
      drawDate,
      giftDate,
      budget: budget.trim(),
      maxMembers: Number(maxMembers) || 10,
      role: 'organizer',
      isDrawn: false,
      inviteCode: randomCode,
      members: [{ id: 'me', name: 'Вы (Организатор)', avatar: '' }],
    };

    setCreatedGroup(newGroup);
    onCreated(newGroup);
  };

  const inviteLink = createdGroup
    ? `${window.location.origin}/?join=${createdGroup.inviteCode}`
    : '';

  const copyText = (text) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (createdGroup) {
    return (
      <div className="create-group">
        <h2 className="create-group__title">Группа создана! 🎄</h2>
        <p className="create-group__sub">
          Отправь ссылку или код друзьям, чтобы они присоединились к «{createdGroup.title}».
        </p>

        <div className="share-box">
          <div className="share-row">
            <span className="share-label">Код приглашения:</span>
            <strong className="share-code">{createdGroup.inviteCode}</strong>
            <button
              type="button"
              className="mini-copy-btn"
              onClick={() => copyText(createdGroup.inviteCode)}
            >
              Копировать код
            </button>
          </div>

          <div className="share-row">
            <span className="share-label">Ссылка:</span>
            <input type="text" readOnly value={inviteLink} className="share-input" />
            <button
              type="button"
              className="mini-copy-btn"
              onClick={() => copyText(inviteLink)}
            >
              Копировать ссылку
            </button>
          </div>

          {copied && <div className="copy-toast">Скопировано в буфер обмена!</div>}
        </div>

        <Button variant="green" onClick={onClose}>
          Вернуться на главный экран
        </Button>
      </div>
    );
  }

  return (
    <form className="create-group" onSubmit={handleSubmit}>
      <h2 className="create-group__title">Создать группу</h2>

      <label className="cg-label">
        Название группы
        <input
          type="text"
          className="cg-input"
          placeholder="Например, Тайный Санта в офисе"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <div className="cg-row-2">
        <label className="cg-label">
          Дата жеребьёвки
          <input
            type="date"
            className="cg-input"
            value={drawDate}
            onChange={(e) => setDrawDate(e.target.value)}
            required
          />
        </label>

        <label className="cg-label">
          Дата вручения
          <input
            type="date"
            className="cg-input"
            value={giftDate}
            onChange={(e) => setGiftDate(e.target.value)}
            required
          />
        </label>
      </div>

      <div className="cg-row-2">
        <label className="cg-label">
          Бюджет подарка
          <input
            type="text"
            className="cg-input"
            placeholder="Например, 5000 ₸ / 1500 ₽"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
          />
        </label>

        <label className="cg-label">
          Количество участников
          <input
            type="number"
            min="3"
            max="100"
            className="cg-input"
            value={maxMembers}
            onChange={(e) => setMaxMembers(e.target.value)}
            required
          />
        </label>
      </div>

      <Button type="submit" variant="red">
        Создать и получить ссылку
      </Button>
    </form>
  );
}