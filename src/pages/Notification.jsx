import { useState } from 'react';
import Sidebar from '../components/sidebar.jsx';
import styles from './styles/notification.module.css';

const INITIAL_NOTIFICATIONS = {
    today: [
        {
            id: 'n1',
            initials: 'SD',
            username: 'studio.daily',
            text: 'liked your reel.',
            time: '2h',
            type: 'like',
            previewColor: '#1f2937',
        },
        {
            id: 'n2',
            initials: 'CF',
            username: 'chennai.frames',
            text: 'started following you.',
            time: '4h',
            type: 'follow',
            isFollowing: false,
        },
    ],
    thisWeek: [
        {
            id: 'n3',
            initials: 'UN',
            username: 'ui.notes',
            text: 'commented: "Clean layout proportions!"',
            time: '2d',
            type: 'comment',
            previewColor: '#1e3a5f',
        },
        {
            id: 'n4',
            initials: 'MT',
            username: 'minimal.type',
            text: 'mentioned you in a comment.',
            time: '4d',
            type: 'comment',
            previewColor: '#312e81',
        },
        {
            id: 'n5',
            initials: 'RC',
            username: 'reelcraft.in',
            text: 'started following you.',
            time: '5d',
            type: 'follow',
            isFollowing: true,
        },
    ],
};

function NotificationRow({ item, onToggleFollow }) {
    const badgeClass =
        item.type === 'like'
            ? styles.badgeLike
            : item.type === 'comment'
              ? styles.badgeComment
              : styles.badgeFollow;

    return (
        <li className={styles.notificationRow}>
            <div className={styles.avatarWrap}>
                <div className={item.type === 'follow' ? styles.avatarPlain : styles.avatarRing}>
                    <div className={styles.avatar}>{item.initials}</div>
                </div>
                <span className={`${styles.badge} ${badgeClass}`} aria-hidden="true" />
            </div>

            <div className={styles.content}>
                <p className={styles.message}>
                    <span className={styles.username}>{item.username}</span>{' '}
                    <span className={styles.bodyText}>{item.text}</span>{' '}
                    <span className={styles.time}>{item.time}</span>
                </p>
            </div>

            {item.type === 'follow' ? (
                <button
                    type="button"
                    onClick={() => onToggleFollow(item.id)}
                    className={item.isFollowing ? styles.followingBtn : styles.followBtn}
                >
                    {item.isFollowing ? 'Following' : 'Follow'}
                </button>
            ) : (
                <div
                    className={styles.mediaThumb}
                    style={{ backgroundColor: item.previewColor }}
                    aria-hidden="true"
                />
            )}
        </li>
    );
}

function Notification() {
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

    const handleToggleFollow = (id) => {
        setNotifications((prev) => ({
            today: prev.today.map((item) =>
                item.id === id ? { ...item, isFollowing: !item.isFollowing } : item
            ),
            thisWeek: prev.thisWeek.map((item) =>
                item.id === id ? { ...item, isFollowing: !item.isFollowing } : item
            ),
        }));
    };

    return (
        <div className={styles.mainContainer}>
            <aside className={styles.sidebarContainer}>
                <Sidebar />
            </aside>

            <main className={styles.notificationPage}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Notifications</h1>
                </header>

                <div className={styles.feedColumn}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Today</h2>
                        <ul className={styles.list}>
                            {notifications.today.map((item) => (
                                <NotificationRow
                                    key={item.id}
                                    item={item}
                                    onToggleFollow={handleToggleFollow}
                                />
                            ))}
                        </ul>
                    </section>

                    <div className={styles.divider} />

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>This week</h2>
                        <ul className={styles.list}>
                            {notifications.thisWeek.map((item) => (
                                <NotificationRow
                                    key={item.id}
                                    item={item}
                                    onToggleFollow={handleToggleFollow}
                                />
                            ))}
                        </ul>
                    </section>
                </div>
            </main>
        </div>
    );
}

export default Notification;