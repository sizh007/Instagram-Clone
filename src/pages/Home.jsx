import Sidebar from '../components/sidebar';
import Feed from '../components/feed';
import Suggestion from '../components/suggestion';

import styles from './styles/home.module.css';

function Home() {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.sidebarContainer}>
                <Sidebar />
            </div>

            <div className={styles.feedContainer}>
                <Feed />
            </div>

            <div className={styles.suggestionContainer}>
                <Suggestion />
            </div>
        </div>
    );
}

export default Home;