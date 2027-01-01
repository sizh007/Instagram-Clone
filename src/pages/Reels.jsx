import ReelsTemplate from '../components/reelsTemplate';
import Sidebar from '../components/sidebar';
import styles from './styles/reels.module.css';

const DEMO_REELS = [
    {
        id: 1,
        username: 'user.name1',
        caption: 'Caption of reels goes here',
        audio: 'Original audio · user.name',
        likes: '1.65K',
        comments: '165',
        shares: '1,650',
    },
    {
        id: 2,
        username: 'user.name2',
        caption: 'Caption of reels goes here',
        audio: 'Original audio · user.name',
        likes: '615K',
        comments: '615',
        shares: '6,150',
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