import Sidebar from '../components/sidebar';
import styles from './styles/more.module.css';

function More() {
    return (
        <div className={styles.mainContainer}>
            <div className={styles.sidebarContainer}>
                <Sidebar />
            </div>
            <div className={styles.moreMessage}>
                <p className={styles.message}>
                    The Source Code is available in my{' '}
                    <a
                        className={styles.repoLink}
                        href="https://github.com/sizh007/Instagram-Clone"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Github
                    </a>
                </p>
            </div>
        </div>
    );
}

export default More;