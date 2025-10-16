import Games from "./Games"

export default function SelectedGames({
    selectedGames,
    removeSelectedGame,
    addSelectedGame
}) {
    return (
        <section className='selected-games-section'>
            <div className="inner-wrap">
                <h2>Your Games</h2>
                {selectedGames.length > 0 ? (
                    <Games
                        games={selectedGames}
                        selectedGames={selectedGames}
                        addSelectedGame={addSelectedGame}
                        removeSelectedGame={removeSelectedGame}
                    />
                ) : (
                    <>
                        <p><b>You haven’t added any games yet.</b></p>
                        <p>Get started by adding games above. Once you have 3 you’ll be able to get recommendations.</p>
                    </>
                )}
            </div>
        </section>
    )
}