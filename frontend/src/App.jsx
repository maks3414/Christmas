import { useState } from 'react';
import Scene from './components/Scene/Scene';
import Topbar from './components/Topbar/Topbar';
import Button from './components/Button/Button';
import Modal from './components/Modal/Modal';
import AvatarMenu from './components/AvatarMenu/AvatarMenu';
import CreateGroupModal from './components/CreateGroupModal/CreateGroupModal';
import GroupsModal from './components/GroupsModal/GroupsModal';
import ParticipantModal from './components/ParticipantModal/ParticipantModal';
import './App.css';

export default function App() {
  // 'none' | 'avatar' | 'create' | 'groups' | 'participant' | 'chats'
  const [modal, setModal] = useState('none');

  const [user, setUser] = useState({
    isLoggedIn: false,
    nickname: 'Гость',
    contact: '',
    authMethod: 'email',
    avatarUrl: '',
  });

  const [groups, setGroups] = useState([
    {
      id: 'g-1',
      title: 'Новогодний обмен друзей',
      drawDate: '2026-12-20',
      giftDate: '2026-12-29',
      budget: '1500 ₽',
      role: 'organizer', // 'organizer' | 'participant'
      isDrawn: false,
      inviteCode: 'SANTA-2026',
      members: [
        { id: 'u1', name: 'Артём', avatar: '' },
        { id: 'u2', name: 'Мария', avatar: '' },
        { id: 'u3', name: 'Данил', avatar: '' },
      ],
    },
  ]);

  const [selectedGroup, setSelectedGroup] = useState(null);

  const handleGroupCreated = (newGroup) => {
    setGroups((prev) => [newGroup, ...prev]);
  };

  const handleOpenGroup = (group) => {
    setSelectedGroup(group);
    setModal('participant');
  };

  return (
    <div className="home-shell">
      <Scene />

      {/* Аватар остаётся справа сверху */}
      <Topbar user={user} onAvatarClick={() => setModal('avatar')} />

      {/* Окно с заголовком и кнопками по центру экрана */}
      <main className="home-center-stage">
        <div className="home-menu-box">
          <div className="garland-edge" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={`garland-lamp lamp-${i % 4}`} />
            ))}
          </div>

          <h1 className="home-title">Тайный Санта</h1>

          <div className="home-actions">
            <Button variant="cream" onClick={() => setModal('chats')}>
              Чаты
            </Button>
            <Button variant="cream" onClick={() => setModal('groups')}>
              Группы, в которых принимаю участие
            </Button>
            <Button variant="cream" onClick={() => setModal('create')}>
              Создать группу
            </Button>
          </div>
        </div>
      </main>

      <Modal isOpen={modal === 'avatar'} onClose={() => setModal('none')}>
        <AvatarMenu
          user={user}
          onSaveUser={(updated) => setUser(updated)}
          onClose={() => setModal('none')}
        />
      </Modal>

      <Modal isOpen={modal === 'create'} onClose={() => setModal('none')}>
        <CreateGroupModal
          onCreated={handleGroupCreated}
          onClose={() => setModal('none')}
        />
      </Modal>

      <Modal isOpen={modal === 'groups'} onClose={() => setModal('none')}>
        <GroupsModal
          groups={groups}
          onSelectGroup={handleOpenGroup}
        />
      </Modal>

      <Modal isOpen={modal === 'participant'} onClose={() => setModal('none')}>
        <ParticipantModal
          group={selectedGroup}
          onOpenChats={() => setModal('chats')}
        />
      </Modal>

      <Modal isOpen={modal === 'chats'} onClose={() => setModal('none')}>
        <div className="chats-placeholder">
          <h2>Анонимные чаты</h2>
          <p className="chats-placeholder__desc">
            Чат с твоим Сантой и чат с подопечным (добавим полный экран чатов следующим шагом).
          </p>
        </div>
      </Modal>
    </div>
  );
}