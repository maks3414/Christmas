import { useState } from 'react';
import Button from '../Button/Button';
import './GroupsModal.css';

export default function GroupsModal({ groups, onSelectGroup, onJoinByCode }) {
  const [joinCode, setJoinCode] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    if (!joinCode.trim()) return;
    if (onJoinByCode) {
      onJoinByCode(joinCode.trim().toUpperCase());
    }
    setJoinCode('');
  };

  return (
    <div className="groups-modal">
      <h2 className="groups-modal__title">Мои группы</h2>

      <form className="join-code-bar" onSubmit={handleJoin}>
        <input
          type="text"
          className="join-code-input"
          placeholder="Ввести код приглашения..."
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value)}
        />
        <button type="submit" className="join-code-btn">
          Войти
        </button>
      </form>

      {groups.length === 0 ? (
        <p className="groups-empty">Ты пока не состоишь ни в одной группе.</p>
      ) : (
        <div className="groups-list">
          {groups.map((group) => (
            <div key={group.id} className="group-item-card">
              <div className="group-item-top">
                <strong className="group-item-name">{group.title}</strong>
                <span
                  className={`role-tag ${
                    group.role === 'organizer' ? 'role-tag--org' : 'role-tag--part'
                  }`}
                >
                  {group.role === 'organizer' ? 'Организатор' : 'Участник'}
                </span>
              </div>

              <div className="group-item-meta">
                <span>Бюджет: {group.budget}</span>
                <span>•</span>
                <span>Вручение: {group.giftDate || group.drawDate}</span>
              </div>

              <Button
                variant={group.role === 'organizer' ? 'red' : 'green'}
                onClick={() => onSelectGroup(group)}
              >
                Открыть комнату
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}