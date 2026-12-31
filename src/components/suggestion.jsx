import { useState, useEffect } from 'react'

import Suggestion_template from './suggestion_template';
import Loading from './loading';
import ErrorDisplay from './error';

import styles from './suggestion.module.css'

function Suggestion() {

    const [suggestionData, setSuggestionData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoadingState] = useState(true)

    useEffect (() => {
        
        async function fetchSuggestions() {
            
            try {
                const fetched_suggestions = await fetch("https://instagram-clone.xofe-cc.workers.dev/suggestions")

                if (!fetched_suggestions.ok) {
                    throw {
                        code : fetched_suggestions.status,
                        message : fetched_suggestions.statusText,
                        url : fetched_suggestions.url
                    }
                }

                const suggestions = await fetched_suggestions.json()

                setSuggestionData(suggestions)

            } catch (err) {
                console.error(`Suggestion Fetch Error \n ${err}`)
                setError({
                    code: err.code || "Network Error",
                    message: err.message || "Something went wrong",
                    url: err.url || null
                })
            } finally {
                setLoadingState(false)
            }

        }

        fetchSuggestions()

    }, [])

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <ErrorDisplay 
                    error = {error}
                />
    }

    if (!suggestionData) return <p></p>

    const suggestionsList = suggestionData.map((suggestion) => {
        return (
            <Suggestion_template 
                key={suggestion.id}
                profileImage={suggestion.userProfile}
                userName={suggestion.userName}
                description={suggestion.description}
            />
        );
    })

    return (
        <div className={styles.suggestionContainer}>
            <p className={styles.suggestionTitle}>Suggested for you <span>See all</span></p>
            {suggestionsList}
            <p className={styles.metaHelp}>
                About · Help · Press · API · Jobs · Privacy · Terms · Locations · Language
            </p>
            <p className={styles.metaCopyrights}>© 2026 Instagram from Meta</p>
        </div>
    );
}

export default Suggestion