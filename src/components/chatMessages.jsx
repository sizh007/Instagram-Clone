import { useEffect, useState } from 'react';

import MessageTemplate from './message_template'
import Loading from './loading'
import ErrorDisplay from './error'

import styles from './chatMessage.module.css'

function ChatArea() {

    const [messagesData, setMessagesData] = useState(null)
    const [loading, setLoadingState] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {

        async function fetchMessages() {

            try {
                const fetched_messages = await fetch("https://instagram-clone.xofe-cc.workers.dev/messages")
            
                if (!fetched_messages.ok) {
                    throw {
                        code: fetched_messages.status,
                        message: fetched_messages.statusText,
                        url: fetched_messages.url
                    };
                }

                const messages = await fetched_messages.json()

                setMessagesData(messages)
            } catch(err) {
                console.error(`Feed Messages Error \n ${err}`)

                setError({
                    code: err.code || "Network Error",
                    message: err.message || "Something went wrong",
                    url: err.url || null
                })
            } finally {
                setLoadingState(false)
            }

        }

        fetchMessages()

    }, [])

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <ErrorDisplay 
                    error={error}
                />
    }

    if (!messagesData) return <p></p>

    const chats = messagesData.map((chat) => {
        return (
            <MessageTemplate
                key={chat.id}
                userProfile={chat.userProfile}
                userName={chat.userName}
                lastMessage={chat.lastMessage}
                messageCount={chat.messageCount}
            />
        );
    })

    return (

        <div className={styles.chatAreaContainer}>

            <div className={styles.userProfiles}>
                {chats}
            </div>

            <div className={styles.messagePanel}>
                <p className={styles.chatView}>Start Chatting</p>
            </div>

        </div>

    );
}

export default ChatArea