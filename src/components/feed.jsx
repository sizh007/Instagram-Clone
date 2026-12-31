import { useState, useEffect } from 'react'

import Story from './story_template'
import Post from './post_template'
import Loading from './loading'
import ErrorDisplay from './error'
import styles from './feed.module.css'

function Feed() {

    const [userStoriesData, setUserStoriesData] = useState(null)
    const [userPostsData, setUserPostsData] = useState(null)

    const [loading, setLoadingState] = useState(true)

    const [error, setError] = useState(null)

    useEffect(() => {
        
        async function fetchFeed() {
            try {
                const [fetched_stories, fetched_posts] = await Promise.all([
                    fetch("https://instagram-clone.xofe-cc.workers.dev/stories"),
                    fetch("https://instagram-clone.xofe-cc.workers.dev/posts")
                ])

                if (!fetched_stories.ok) {
                    throw {
                        code: fetched_stories.status,
                        message: fetched_stories.statusText,
                        url: fetched_stories.url
                    };
                }


                if (!fetched_posts.ok) {
                    throw {
                        code: fetched_posts.status,
                        message: fetched_posts.statusText,
                        url: fetched_posts.url
                    };
                }


                const storiesData = await fetched_stories.json()
                const postsData = await fetched_posts.json()

                setUserStoriesData(storiesData)
                setUserPostsData(postsData)

            } catch (err) {
                console.error(`Feed Fetch Error \n ${err}`)

                setError({
                    code: err.code || "Network Error",
                    message: err.message || "Something went wrong",
                    url: err.url || null
                })
            } finally {
                setLoadingState(false)
            }
        }

        fetchFeed()

    }, [])

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <ErrorDisplay 
                    error={error}
                />
    }

    if (!userStoriesData || !userPostsData) return <p></p>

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
                                    date={post.date}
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