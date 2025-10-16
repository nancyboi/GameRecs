import { useState } from "react"

export default function Games({
    games,
    selectedGames,
    removeSelectedGame,
    addSelectedGame
}) {
    const [activeGameId, setActiveGameId] = useState(null)

    function convertUnixTime(unixTime) {
        const date = new Date(unixTime * 1000)
        if(date != "Invalid Date"){
            return date.getFullYear()
        } else{
            return
        }
        
    }

    return (
        <ul className="games-list">
            {games.map((game) => {
                if (!game) return null;
                return (
                    game &&
                    <li key={game.id} className="game">
                        <div className="game-img-info">
                            {game.cover ? <img loading="lazy" src={game.cover.url.replace("t_thumb", "t_cover_big")} /> : <img src="./src/assets/game_placeholder.jpg"/>}
                            <div className="game-info">
                                <h2>{game.name}</h2>
                                <p>{game.genres?.map(g => g.name).join(", ")}</p>
                                <p>{convertUnixTime(game.first_release_date)}</p>
                            </div>
                        </div>

                        <div className="game-buttons">
                            {game.summary && (
                                <>
                                    <button type="button" onClick={() => setActiveGameId(game.id)}>More Info <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM288 224C288 206.3 302.3 192 320 192C337.7 192 352 206.3 352 224C352 241.7 337.7 256 320 256C302.3 256 288 241.7 288 224zM280 288L328 288C341.3 288 352 298.7 352 312L352 400L360 400C373.3 400 384 410.7 384 424C384 437.3 373.3 448 360 448L280 448C266.7 448 256 437.3 256 424C256 410.7 266.7 400 280 400L304 400L304 336L280 336C266.7 336 256 325.3 256 312C256 298.7 266.7 288 280 288z" /></svg></button>

                                    {activeGameId === game.id &&
                                        <div className="game-summary">
                                            <button onClick={() => setActiveGameId(null)}>Close <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg></button>
                                            <p>{game.summary}</p>
                                        </div>
                                    }
                                </>
                            )}

                            {selectedGames.some(selectedGame => selectedGame.id == game.id) ?
                                <button className="remove" type="button" onClick={() => removeSelectedGame(game)}>Remove
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" /></svg>
                                </button> :
                                <button type="button" onClick={() => addSelectedGame(game)}>Add
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" /></svg>
                                </button>
                            }
                        </div>
                    </li>
                )
            })}

        </ul>
    )
}