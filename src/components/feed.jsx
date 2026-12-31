import { useState, useEffect } from 'react'
import Story from './story_template'
import Post from './post_template'
import styles from './feed.module.css'

function Feed() {

    const [userStoriesData, setUserStoriesData] = useState(null)
    const [userPostsData, setUserPostsData] = useState(null)

    const [loading, setLoadingState] = useState(true)

    const [error, setError] = useState(null)

    useEffect(() => {
        
        async function fetchData() {
            try {
                const [fetched_stories, fetched_posts] = await Promise.all([
                    fetch("http://localhost:3000/stories"),
                    fetch("http://localhost:3000/posts")
                ])

                if(!fetched_stories.ok) {
                    throw new Error(`HTTP error Status: ${fetched_stories.status}`)
                }

                if(!fetched_posts.ok) {
                    throw new Error(`HTTP error Status: ${fetched_posts.status}`)
                }

                const storiesData = await fetched_stories.json()

                const postsData = await fetched_posts.json()

                setUserStoriesData(storiesData)

                setUserPostsData(postsData)
            } catch (err) {
                console.error(`Error occured : ${err.message}`)
                setError(err.message)
            } finally {
                setLoadingState(false)
            }
        }

        fetchData()

    }, [])

    if (loading) {
        return <p>loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    const stories_list = userStoriesData.map((user) => {
                            return (
                                <Story
                                    key={user.id}
                                    userProfile={user.userProfile}
                                    userName={user.userName}
                                />
                            );
                        })

    const posts_list = userPostsData.map((post) => {
                            return (
                                <Post
                                    key={post.id}
                                    profileImage={post.profileImage}
                                    userName={post.userName}
                                    postImage={post.postImage}
                                    location={post.location}
                                    caption={post.caption}
                                />
                            );
                        })

    return (

        <div className={styles.feedContent}>

            <div className={styles.stories_list}>
                {stories_list}
            </div>

            <div className={styles.posts_list}>
                {posts_list}
            </div>

        </div>

    );

}

export default Feed