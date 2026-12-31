import styles from './post_template.module.css'

function Post(props) {
  return (
    <div className={styles.posts}>
      <div className={styles.topBar}>
        <img
          src={props.profileImage}
          alt={`${props.userName} profile image`}
        />
        <div className={styles.userMeta}>
          <p className={styles.userName}>{props.userName} · <span>{props.date}</span></p>
          {props.location && (
            <p className={styles.location}>{props.location}</p>
          )}
        </div>
        <i className="bi bi-three-dots" />
      </div>

      <div className={styles.actualPost}>
        <img
          src={props.postImage}
          alt={`Post by ${props.userName}`}
        />
      </div>

      <div className={styles.socials}>
        <i className="bi bi-heart" />
        <i className="bi bi-chat" />
        <i className="bi bi-repeat" />
        <i className="bi bi-send" />

        <i className={`bi bi-bookmark ${styles.bookmark}`} />
      </div>

      <div className={styles.caption}>
        <p>{props.caption}</p>
      </div>
    </div>
  );
}

export default Post