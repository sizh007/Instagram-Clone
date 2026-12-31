import styles from './message_template.module.css'

function MessageTemplate(props) {
    return (
        <div className={styles.messageContainer}>
            <div className={styles.profileIcon}>
                <img src={props.userProfile} alt={props.userName} />
            </div>
            <div className={styles.messageDetails}>
                <p className={styles.userName}>{props.userName}</p>
                <p className={styles.latestMessage}>{props.lastMessage}</p>
            </div>
            {props.messageCount > 0 && (
                <div className={styles.messageCountContainer}>
                    <p className={styles.messageCount}>{props.messageCount}</p>
                </div>
            )}
        </div>
    );
}

export default MessageTemplate