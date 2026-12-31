import styles from './story_template.module.css'

function Story (props) {
    return (
        <div className={styles.storyContainer}>
            <img src={props.userProfile} alt="profile_pic" />
            <p>{props.userName}</p>
        </div>
    );
}

export default Story