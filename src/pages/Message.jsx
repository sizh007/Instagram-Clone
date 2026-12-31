import Sidebar from '../components/sidebar';

import styles from './styles/message.module.css'

function Message() {
    return (

        <div className={styles.mainContainer}>

            <div className={styles.sidebarContainer}>
                <Sidebar />
            </div>

            <div className={styles.userProfiles}>

            </div>

            <div className={styles.messagePanel}>
                
            </div>

        </div>

    );
}

export default Message