import styles from './error.module.css'

function ErrorDisplay({ error }) {
    return (
        <div className={styles.errorContainer}>
            <div className={styles.errorCard}>
                <p className={styles.errorText}>Error Code : {error.code}</p>
                <p className={styles.errorText}>Error Message : {error.message}</p>
                {error.url && (
                    <p className={styles.errorText}>Url : {error.url}</p>
                )}
            </div>
        </div>
    )
}

export default ErrorDisplay
