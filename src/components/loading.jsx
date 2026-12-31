import styles from './loading.module.css';

function Loading() {
    return (
        <div className={styles.loadingContainer}>
            <p className={styles.loadingText}>LOADING</p>
        </div>
    );
}

export default Loading;
