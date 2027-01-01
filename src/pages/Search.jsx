import Sidebar from '../components/sidebar';
import styles from './styles/search.module.css';

const EXPLORE_REELS = [
    { id: 1, label: 'Reel 1', views: '124K', color: '#1f2937' },
    { id: 2, label: 'Reel 2', views: '89.4K', color: '#3f2e21' },
    { id: 3, label: 'Reel 3', views: '210K', color: '#0f172a' },
    { id: 4, label: 'Reel 4', views: '54.2K', color: '#4c1d3d' },
    { id: 5, label: 'Reel 5', views: '18.7K', color: '#134e4a' },
    { id: 6, label: 'Reel 6', views: '302K', color: '#1e3a5f' },
    { id: 7, label: 'Reel 7', views: '95.1K', color: '#111827' },
    { id: 8, label: 'Reel 8', views: '41.8K', color: '#312e81' },
    { id: 9, label: 'Reel 9', views: '167K', color: '#7c2d12' },
];

function Search() {
    return (
        <div className={styles.mainContainer}>
            <aside className={styles.sidebarContainer}>
                <Sidebar />
            </aside>

            <main className={styles.searchPage}>
                <section className={styles.searchPanel} aria-label="Search">
                    <header className={styles.header}>
                        <h1 className={styles.title}>Search</h1>

                        <div className={styles.inputWrapper}>
                            <svg
                                className={styles.searchIcon}
                                viewBox="0 0 24 24"
                                width="16"
                                height="16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                            >
                                <circle cx="11" cy="11" r="7" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>

                            <input
                                type="search"
                                className={styles.input}
                                placeholder="Search"
                                aria-label="Search"
                            />
                        </div>
                    </header>

                    <div className={styles.divider} />

                    <div className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Recent</h2>
                            <button type="button" className={styles.linkBtn}>
                                Clear all
                            </button>
                        </div>

                        <ul className={styles.resultList}>
                            <li className={styles.resultRow}>
                                <div className={styles.avatar}>U1</div>
                                <div className={styles.meta}>
                                    <span className={styles.username}>
                                        user.name1
                                        <span className={styles.verified}>✓</span>
                                    </span>
                                    <span className={styles.subtext}>User1</span>
                                </div>
                                <button type="button" className={styles.removeBtn} aria-label="Remove">
                                    ×
                                </button>
                            </li>

                            <li className={styles.resultRow}>
                                <div className={styles.avatar}>U2</div>
                                <div className={styles.meta}>
                                    <span className={styles.username}>user.name2</span>
                                    <span className={styles.subtext}>User2</span>
                                </div>
                                <button type="button" className={styles.removeBtn} aria-label="Remove">
                                    ×
                                </button>
                            </li>

                            <li className={styles.resultRow}>
                                <div className={styles.avatar}>U3</div>
                                <div className={styles.meta}>
                                    <span className={styles.username}>
                                        user.name3
                                        <span className={styles.verified}>✓</span>
                                    </span>
                                    <span className={styles.subtext}>User3</span>
                                </div>
                                <button type="button" className={styles.removeBtn} aria-label="Remove">
                                    ×
                                </button>
                            </li>
                        </ul>
                    </div>
                </section>

                <section className={styles.explorePanel} aria-label="Explore Reels">
                    <div className={styles.exploreGrid}>
                        {EXPLORE_REELS.map((reel) => (
                            <article
                                key={reel.id}
                                className={styles.reelCard}
                                style={{ backgroundColor: reel.color }}
                            >
                                <span className={styles.reelBadge} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="3" width="18" height="18" rx="4" />
                                        <line x1="3" y1="8.5" x2="21" y2="8.5" />
                                        <line x1="8" y1="3" x2="10.5" y2="8.5" />
                                        <line x1="14" y1="3" x2="16.5" y2="8.5" />
                                        <polygon points="10 12 10 17.5 15 14.75 10 12" fill="currentColor" stroke="none" />
                                    </svg>
                                </span>

                                <span className={styles.reelLabel}>{reel.label}</span>

                                <div className={styles.reelHoverOverlay}>
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                                        <polygon points="6 4 20 12 6 20 6 4" />
                                    </svg>
                                    <span>{reel.views}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Search;