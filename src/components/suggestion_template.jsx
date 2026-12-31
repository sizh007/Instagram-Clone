import styles from './suggestion_template.module.css';

function Suggestion_template(props) {
    return (
        <div className={styles.userSuggestion}>
            <img 
                src={props.profileImage} 
                alt="Profile Image" 
                className={styles.suggestionUserprofile} 
            />
            <div className={styles.userInfo}>
                <p className={styles.suggestionUsername}>{props.userName}</p>
                <p className={styles.suggestionDescription}>{props.description}</p>
            </div>
            <p className={styles.followBtn}>Follow</p>
        </div>
    );
}

export default Suggestion_template;