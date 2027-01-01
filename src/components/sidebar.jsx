import { useNavigate } from 'react-router-dom'

import styles from './sidebar.module.css';

function Sidebar() {

    const navigateTo = useNavigate()

    return (
        <aside className={styles.sidebar} aria-label="Primary sidebar">
            <div className={styles.upperSidebar}>
                <p onClick={() => navigateTo("/")} className={styles.instagram_text} aria-label="Instagram Home">
                    Instagram
                </p>

                <nav className={styles.navLinks} aria-label="Main navigation">
                    <button type="button" className={styles.navItem}  onClick={()=>navigateTo("/home")}>
                        <i className="bi bi-house-door" aria-hidden="true"></i>
                        <span>Home</span>
                    </button>
                    <button type="button" className={styles.navItem} onClick={()=>navigateTo("/reels")}>
                        <i className="bi bi-file-play" aria-hidden="true"></i>
                        <span>Reels</span>
                    </button>
                    <button type="button" className={styles.navItem} onClick={()=>navigateTo("/message")}>
                        <i className="bi bi-send" aria-hidden="true"></i>
                        <span>Messages</span>
                    </button>
                    <button type="button" className={styles.navItem} onClick={()=>navigateTo("/search")}>
                        <i className="bi bi-search" aria-hidden="true"></i>
                        <span>Search</span>
                    </button>
                    <button type="button" className={styles.navItem} onClick={()=>navigateTo("/notifications")}>
                        <i className="bi bi-balloon-heart" aria-hidden="true"></i>
                        <span>Notifications</span>
                    </button>
                    <button type="button" className={styles.navItem} onClick={()=>navigateTo("/profile")}>
                        <i className="bi bi-person-circle" aria-hidden="true"></i>
                        <span>Profile</span>
                    </button>
                </nav>
            </div>

            <div className={styles.lowerSidebar}>
                <button type="button" className={styles.navItem} onClick={()=>navigateTo("/threads")}>
                    <i className="bi bi-threads" aria-hidden="true"></i>
                    <span>Threads</span>
                </button>
                <button type="button" className={styles.navItem} onClick={()=>navigateTo("/more")}>
                    <i className="bi bi-list" aria-hidden="true"></i>
                    <span>More</span>
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
