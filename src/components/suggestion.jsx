import styles from './suggestion.module.css'
import Suggestion_template from './suggestion_template';

function Suggestion() {
    return (
        <div className={styles.suggestionContainer}>
            <p className={styles.suggestionTitle}>Suggested for you <span>See all</span></p>
            <Suggestion_template 
                profileImage="http://localhost:3000/posts_assets/profile1.jpg"
                userName="Yuvan Raaja"
                description="Suggested for you"
            />
        </div>
    );
}

export default Suggestion