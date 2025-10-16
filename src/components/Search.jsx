import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";

export default function Search({
    loading,
    error,
    searchResults,
    selectedGames,
    removeSelectedGame,
    addSelectedGame,
    textInput,
    setTextInput
}) {
    const [searchVisible, setSearchVisible] = useState(false)

    useEffect(() => {
        if (searchVisible) {
            document.querySelector('.site-wrap').style.overflow = "hidden"
        } else {
            document.querySelector('.site-wrap').style.overflow = "auto"
        }
    }, [searchVisible])

    return (
        <section className='search-section'>
            <div className="inner-wrap">
                <SearchBar
                    textInput={textInput}
                    setTextInput={setTextInput}
                    setSearchVisible={setSearchVisible}
                />

                <SearchResults
                    loading={loading}
                    error={error}
                    searchResults={searchResults}
                    selectedGames={selectedGames}
                    removeSelectedGame={removeSelectedGame}
                    addSelectedGame={addSelectedGame}
                    textInput={textInput}
                    searchVisible={searchVisible}
                    setSearchVisible={setSearchVisible}
                />
            </div>
        </section>
    )
}