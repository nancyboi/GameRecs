import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Search from './components/Search'
import SelectedGames from './components/SelectedGames'
import SuggestedGames from './components/SuggestedGames'

function App() {
  const [textInput, setTextInput] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [selectedGames, setSelectedGames] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (textInput.length < 3) {
      setSearchResults([])
      return
    }

    const tokens = textInput.trim().split(/\s+/);
    const conditions = tokens.map(word => `name ~ *"${word}"*`).join(" & ");

    const controller = new AbortController;
    const signal = controller.signal

    const typingTimer = setTimeout(() => {
      setLoading(true)

      fetch("https://gamerecs.onrender.com/api/igdb", {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query:
            `where ${conditions}
            & version_parent = null
            & parent_game = null
            & cover != null;
            fields id, name, summary, rating, cover.url, genres.name, first_release_date;
            sort rating desc;`
        }),
        signal,
      })
        .then((res) => res.json())
        .then((response) => {
          setSearchResults(response)
          setError(null)
        })
        .catch(err => {
          if (err.name !== "AbortError") {
            console.error("Fetch error:", err);
            setError("Something went wrong fetching games.");
          }
        })
        .finally(() => {
          setLoading(false)
        });
    }, 400)

    return () => {
      clearTimeout(typingTimer)
      controller.abort()
    }
  }, [textInput])

  function addSelectedGame(game) {
    setSelectedGames(prev => {
      if (prev.some(g => g.id === game.id)) return prev;

      const updated = [...prev, {
        id: game.id,
        cover: game.cover,
        name: game.name,
        summary: game.summary,
        rating: game.rating,
        genres: game.genres,
        first_release_date: game.first_release_date
      }]

      return updated
    })
  }

  function removeSelectedGame(game) {
    setSelectedGames(prev => prev.filter((item) => item.id !== game.id))
  }

  return (
    <div className='site-wrap'>
      <Header />

      <Search
        loading={loading}
        error={error}
        searchResults={searchResults}
        selectedGames={selectedGames}
        removeSelectedGame={removeSelectedGame}
        addSelectedGame={addSelectedGame}
        textInput={textInput}
        setTextInput={setTextInput}
      />

      <SelectedGames
        selectedGames={selectedGames}
        removeSelectedGame={removeSelectedGame}
        addSelectedGame={addSelectedGame}
      />

      <SuggestedGames
        selectedGames={selectedGames}
        addSelectedGame={addSelectedGame}
        removeSelectedGame={removeSelectedGame}
        error={error}
      />
    </div>
  )
}

export default App
