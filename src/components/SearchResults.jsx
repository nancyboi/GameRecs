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
                        <p>Loading..</p>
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