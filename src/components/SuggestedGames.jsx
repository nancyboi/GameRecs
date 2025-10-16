import Groq from "groq-sdk";
import { useEffect, useState } from "react";
import Games from "./Games";

export default function SuggestedGames({
    selectedGames,
    addSelectedGame,
    removeSelectedGame
}) {
    const [suggestedGames, setSuggestedGames] = useState([])
    const [loading, setLoading] = useState(false)
    const [detailedGames, setDetailedGames] = useState([])
    const [error, setError] = useState(null)
    const [suggestedGamesVisible, setSuggestedGamesVisible] = useState(false)

    const gameNames = selectedGames.map(game => game.name)

    const gameGenres = [
        ...new Set(
            selectedGames.flatMap(game => game.genres?.map(g => g.name) || [])
        )
    ].join(", ");

    const groq = new Groq({ apiKey: import.meta.env.VITE_GROQ_KEY, dangerouslyAllowBrowser: true });

    async function getGameSuggestions() {
        try {
            setLoading(true)

            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `
                        You are a precise JSON generator.
                        You must always respond with a valid JSON array of game titles, and nothing else.
                        Never include <think> tags or explanations.
                    `
                    },
                    {
                        role: "user",
                        content: `
                        You are a video game recommendation system.
                        I like the following games: ${gameNames.join(", ")}.

                        Your task:
                        - Recommend exactly 5 different video games based on those preferences.
                        - Respond ONLY with a valid JSON array of strings.
                        - Do NOT include any explanations, tags, or extra text.

                        Example of correct output:
                        ["Game 1", "Game 2", "Game 3", "Game 4", "Game 5"]
                    `,
                    },
                ],
                model: "openai/gpt-oss-20b",
            });

            const response = chatCompletion.choices[0].message.content.trim()

            // Try parsing directly
            let parsed;
            try {
                parsed = JSON.parse(response);
            } catch {
                // fallback if it’s wrapped in text or tags
                const match = response.match(/\[[\s\S]*\]/);
                parsed = match ? JSON.parse(match[0]) : [];
            }

            setSuggestedGames(parsed);
            setSuggestedGamesVisible(true)

        } catch (error) {
            console.error("Error fetching suggestions:", error);
        } finally {
            if (typeof setLoading === "function") setLoading(false);
        }
    }

    useEffect(() => {
        getDetailedGames(suggestedGames);
        console.log(suggestedGames)
    }, [suggestedGames])

    function getDetailedGames(suggestedGames) {
        setDetailedGames([])
        suggestedGames.map((game) => {
            fetch("https://gamerecs.onrender.com/api/igdb", {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    query:
                        `search "${game}";
                        fields id, name, summary, rating, cover.url, genres.name, first_release_date;
                        limit 1;`
                }),
            })
                .then((res) => res.json())
                .then((response) => {


                    setDetailedGames(prev => [...prev, response[0]])

                    setError(null)
                })
                .catch(err => {
                    if (err.name !== "AbortError") {
                        console.error("Fetch error:", err);
                    }
                })
        })
    }

    return (

        selectedGames.length >= 3 && (
            <section className={`suggested-games-section ${suggestedGamesVisible ? "suggested-games-visible" : "suggested-games-hidden"}`}>
                <div className="inner-wrap">
                    <div className={!suggestedGamesVisible ? "button-wrap" : "suggested-game-close-button"}>
                        {(selectedGames.length >= 3 && !loading && !suggestedGamesVisible) &&
                            <button onClick={getGameSuggestions}>Get game suggestions</button>
                        }
                        {suggestedGamesVisible &&
                            <button onClick={() => setSuggestedGamesVisible(false)}>
                                Close
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path d="M183.1 137.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L275.2 320 137.9 457.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l137.3-137.4 137.4 137.3c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L365.8 320l137.3-137.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L320.5 274.7z" />
                                </svg>
                            </button>
                        }
                        {loading && (
                            <div className="getting-game-suggestions">
                                <p>Getting game suggestions</p>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="loading-spinner"><path d="M272 112C272 85.5 293.5 64 320 64C346.5 64 368 85.5 368 112C368 138.5 346.5 160 320 160C293.5 160 272 138.5 272 112zM272 528C272 501.5 293.5 480 320 480C346.5 480 368 501.5 368 528C368 554.5 346.5 576 320 576C293.5 576 272 554.5 272 528zM112 272C138.5 272 160 293.5 160 320C160 346.5 138.5 368 112 368C85.5 368 64 346.5 64 320C64 293.5 85.5 272 112 272zM480 320C480 293.5 501.5 272 528 272C554.5 272 576 293.5 576 320C576 346.5 554.5 368 528 368C501.5 368 480 346.5 480 320zM139 433.1C157.8 414.3 188.1 414.3 206.9 433.1C225.7 451.9 225.7 482.2 206.9 501C188.1 519.8 157.8 519.8 139 501C120.2 482.2 120.2 451.9 139 433.1zM139 139C157.8 120.2 188.1 120.2 206.9 139C225.7 157.8 225.7 188.1 206.9 206.9C188.1 225.7 157.8 225.7 139 206.9C120.2 188.1 120.2 157.8 139 139zM501 433.1C519.8 451.9 519.8 482.2 501 501C482.2 519.8 451.9 519.8 433.1 501C414.3 482.2 414.3 451.9 433.1 433.1C451.9 414.3 482.2 414.3 501 433.1z" /></svg>
                            </div>
                        )}
                    </div>


                    {(detailedGames.length > 0 && suggestedGamesVisible) && (
                        <Games
                            games={detailedGames}
                            selectedGames={selectedGames}
                            addSelectedGame={addSelectedGame}
                            removeSelectedGame={removeSelectedGame}
                        />
                    )}
                </div>
            </section>
        )

    )
}