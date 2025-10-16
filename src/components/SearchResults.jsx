import Games from "./Games"

export default function SearchResults({
    loading,
    error,
    searchResults,
    selectedGames,
    removeSelectedGame,
    addSelectedGame,
    textInput,
    searchVisible,
    setSearchVisible
}) {
    return (
        <>
            <div className={`search-results ${searchVisible ? "search-visible" : "search-hidden"}`}>
                
                <div className="search-results-inner">
                    <div className="search-results-close-button">
                        <button onClick={() => setSearchVisible(false)}>Close
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                <path d="M183.1 137.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L275.2 320 137.9 457.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l137.3-137.4 137.4 137.3c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L365.8 320l137.3-137.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L320.5 274.7z" />
                            </svg>
                        </button>
                    </div>
                    {loading ? (
                        <>
                            <p>Loading..</p>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="loading-spinner"><path d="M272 112C272 85.5 293.5 64 320 64C346.5 64 368 85.5 368 112C368 138.5 346.5 160 320 160C293.5 160 272 138.5 272 112zM272 528C272 501.5 293.5 480 320 480C346.5 480 368 501.5 368 528C368 554.5 346.5 576 320 576C293.5 576 272 554.5 272 528zM112 272C138.5 272 160 293.5 160 320C160 346.5 138.5 368 112 368C85.5 368 64 346.5 64 320C64 293.5 85.5 272 112 272zM480 320C480 293.5 501.5 272 528 272C554.5 272 576 293.5 576 320C576 346.5 554.5 368 528 368C501.5 368 480 346.5 480 320zM139 433.1C157.8 414.3 188.1 414.3 206.9 433.1C225.7 451.9 225.7 482.2 206.9 501C188.1 519.8 157.8 519.8 139 501C120.2 482.2 120.2 451.9 139 433.1zM139 139C157.8 120.2 188.1 120.2 206.9 139C225.7 157.8 225.7 188.1 206.9 206.9C188.1 225.7 157.8 225.7 139 206.9C120.2 188.1 120.2 157.8 139 139zM501 433.1C519.8 451.9 519.8 482.2 501 501C482.2 519.8 451.9 519.8 433.1 501C414.3 482.2 414.3 451.9 433.1 433.1C451.9 414.3 482.2 414.3 501 433.1z"/></svg>
                        </>
                    ) :
                        error ? (
                            <p>{error}</p>
                        ) :
                            Array.isArray(searchResults) && searchResults.length > 0 ? (
                                <Games
                                    games={searchResults}
                                    selectedGames={selectedGames}
                                    addSelectedGame={addSelectedGame}
                                    removeSelectedGame={removeSelectedGame}
                                />
                            ) : textInput.length >= 3 ? (
                                <p>No results</p>
                            ) :
                                <p>Start typing to search</p>
                    }
                </div>
            </div>
        </>
    )
}