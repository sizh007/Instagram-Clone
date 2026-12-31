import styles from './sidebar.module.css'

let instagram_text_image = "/instagram-text.png"

function Sidebar() {
    return (
        <>
            <div className={styles.sidebar}>
                <div className={styles.upperSidebar}>
                    <img src={instagram_text_image} alt="Instagram" className={styles.instagram_text} />
                    <nav className={styles.navLinks}>
                        <p><i className="bi bi-house-door-fill"></i>Home</p>
                        <p><i className="bi bi-file-play"></i>Reels</p>
                        <p><i className="bi bi-send"></i>Messages</p>
                        <p><i className="bi bi-search"></i>Search</p>
                        <p><i className="bi bi-balloon-heart-fill"></i>Notification</p>
                        <p><i className="bi bi-person-circle"></i>Profile</p>
                    </nav>
                </div>
                <div className={styles.lowerSidebar}>
                    <p><i className="bi bi-threads"></i>Threads</p>
                    <p><i className="bi bi-list"></i>More</p>
                </div>
            </div>
        </>
    );
}

export default Sidebar