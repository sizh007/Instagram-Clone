import Sidebar from '../components/sidebar';
import ChatArea from '../components/chatMessages';

import styles from './styles/message.module.css'

function Message() {

    return (

        <div className={styles.mainContainer}>

            <div className={styles.sidebarContainer}>
                <Sidebar />
            </div>

            <div className={styles.chatsPanel}>
                <ChatArea />
            </div>

        </div>

    );
}

export default Message