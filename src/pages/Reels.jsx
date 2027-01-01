import ReelsTemplate from '../components/reelsTemplate';
import Sidebar from '../components/sidebar';
import styles from './styles/reels.module.css';

const DEMO_REELS = [
    {
        id: 1,
        username: 'user.name',
        caption: 'Caption of reels goes here',
        audio: 'Original audio · user.name',
        likes: '48.2K',
        comments: '612',
        shares: '1,940',
    },
];

function Reels() {
    return (
        <div className={styles.mainContainer}>
            <aside className={styles.sideBar}>
                <Sidebar />
            </aside>

            <main className={styles.reelsContainer}>
                {DEMO_REELS.map((reel) => (
                    <ReelsTemplate key={reel.id} {...reel} />
                ))}
            </main>
        </div>
    );
}

export default Reels;