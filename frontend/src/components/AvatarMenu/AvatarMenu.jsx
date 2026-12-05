import { useState } from 'react';
import Button from '../Button/Button';
import './AvatarMenu.css';

export default function AvatarMenu({ user, onSaveUser, onClose }) {
  const [authMethod, setAuthMethod] = useState('email'); // 'phone' | 'email' | 'telegram'
  const [nickname, setNickname] = useState(user.nickname || '');
  const [contact, setContact] = useState(user.contact || '');
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  const [editMode, setEditMode] = useState(!user.isLoggedIn);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveUser({
      isLoggedIn: true,
      nickname: nickname.trim() || 'Участник',
      contact: contact.trim(),
      authMethod,
      avatarUrl: avatarUrl.trim(),
    });
    setEditMode(false);
  };

  return (
    <div className="avatar-menu">
      <div className="avatar-menu__header">
        <div className="avatar-menu__circle">
          {avatarUrl ? (
            <img src={avatarUrl} alt={nickname || 'Профиль'} />
          ) : (
            <span>🎄</span>
          )}
        </div>
        <div>
          <h2 className="avatar-menu__title">
            {user.isLoggedIn ? user.nickname : 'Гостевой вход'}
          </h2>
          <p className="avatar-menu__sub">
            {user.contact || 'Регистрация по телефону, почте или Telegram'}
          </p>
        </div>
      </div>

      {!editMode && user.isLoggedIn ? (
        <div className="avatar-menu__info-box">
          <div>
            <strong>Ник:</strong> {user.nickname}
          </div>
          <div>
            <strong>Контакт ({user.authMethod}):</strong> {user.contact || 'не указан'}
          </div>
          <Button variant="cream" onClick={() => setEditMode(true)}>
            Изменить данные / сменить аккаунт
          </Button>
          <Button variant="red" onClick={onClose}>
            Готово
          </Button>
        </div>
      ) : (
        <form className="avatar-menu__form" onSubmit={handleSubmit}>
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              className={`auth-tab ${authMethod === 'phone' ? 'is-active' : ''}`}
              onClick={() => setAuthMethod('phone')}
            >
              Телефон
            </button>
            <button
              type="button"
              className={`auth-tab ${authMethod === 'email' ? 'is-active' : ''}`}
              onClick={() => setAuthMethod('email')}
            >
              Почта
            </button>
            <button
              type="button"
              className={`auth-tab ${authMethod === 'telegram' ? 'is-active' : ''}`}
              onClick={() => setAuthMethod('telegram')}
            >
              Telegram
            </button>
          </div>

          <label className="field-label">
            Ник / имя
            <input
              type="text"
              className="field-input"
              placeholder="Например, Алекс"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            {authMethod === 'phone' && 'Номер телефона'}
            {authMethod === 'email' && 'Электронная почта'}
            {authMethod === 'telegram' && 'Username в Telegram'}
            <input
              type={authMethod === 'email' ? 'email' : 'text'}
              className="field-input"
              placeholder={
                authMethod === 'phone'
                  ? '+7 999 000-00-00'
                  : authMethod === 'email'
                    ? 'santa@example.com'
                    : '@username'
              }
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
          </label>

          <label className="field-label">
            Ссылка на аватарку (необязательно)
            <input
              type="url"
              className="field-input"
              placeholder="https://..."
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
            />
          </label>

          <Button type="submit" variant="green">
            Сохранить и войти
          </Button>
        </form>
      )}
    </div>
  );
}