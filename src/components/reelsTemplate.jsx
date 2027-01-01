import styles from './reelsTemplate.module.css';

function ReelsTemplate({
    videoSrc = '',
    posterSrc = '',
    avatarSrc = '',
    username = 'creator_handle',
    caption = 'No Caption',
    audio = 'Original audio',
    likes = '',
    comments = '',
    shares = '',
    isFollowing = false,
    onFollowToggle,
}) {
    return (
        <article className={styles.reelsContainer}>
            <div className={styles.reels}>
                <div className={styles.reelStage}>
                    <div className={styles.reelsContent}>
                        {videoSrc ? (
                            <video
                                className={styles.video}
                                src={videoSrc}
                                poster={posterSrc}
                                controls
                                loop
                                playsInline
                            />
                        ) : (
                            <div className={styles.placeholder}>
                                <span>Reels Unavailable</span>
                            </div>
                        )}
                    </div>

                    <div className={styles.overlay}>
                        <div className={styles.creatorDetails}>
                            <div className={styles.creatorProfile}>
                                {avatarSrc && <img src={avatarSrc} alt={username} />}
                            </div>
                            <span className={styles.creatorId}>{username}</span>
                            <button
                                type="button"
                                className={styles.followBtn}
                                onClick={onFollowToggle}
                            >
                                {isFollowing ? 'Following' : 'Follow'}
                            </button>
                        </div>

                        <p className={styles.caption}>{caption}</p>

                        <div className={styles.audioRow}>
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                                <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
                            </svg>
                            <span>{audio}</span>
                        </div>
                    </div>
                </div>

                <div className={styles.reelsSocials}>
                    <button type="button" className={styles.socialItem} aria-label="Like">
                        <span className={styles.iconBtn}>
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z" />
                            </svg>
                        </span>
                        <span className={styles.count}>{likes}</span>
                    </button>

                    <button type="button" className={styles.socialItem} aria-label="Comment">
                        <span className={styles.iconBtn}>
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                                <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" />
                            </svg>
                        </span>
                        <span className={styles.count}>{comments}</span>
                    </button>

                    <button type="button" className={styles.socialItem} aria-label="Share">
                        <span className={styles.iconBtn}>
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                                <line x1="22" y1="3" x2="9.218" y2="10.083" />
                                <polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" />
                            </svg>
                        </span>
                        <span className={styles.count}>{shares}</span>
                    </button>

                    <button type="button" className={styles.socialItem} aria-label="Save">
                        <span className={styles.iconBtn}>
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21" />
                            </svg>
                        </span>
                    </button>

                    <button type="button" className={styles.socialItem} aria-label="More">
                        <span className={styles.iconBtn}>
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                <circle cx="12" cy="12" r="1.5" />
                                <circle cx="6" cy="12" r="1.5" />
                                <circle cx="18" cy="12" r="1.5" />
                            </svg>
                        </span>
                    </button>

                    <div className={styles.audioDisc} aria-hidden="true">
                        {avatarSrc && <img src={avatarSrc} alt="" />}
                    </div>
                </div>
            </div>
        </article>
    );
}

export default ReelsTemplate;