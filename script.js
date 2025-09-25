const tracksContainer = document.querySelector("#tracksContainer")
const statsContainer = document.querySelector("#statsContainer")

async function fetchUsers() {
    const tracksRes = await fetch("https://kitek.ktkv.dev/songs.json")
    const json = await tracksRes.json()
    console.log(json);

    let govno = 0
    
    for (let i = 0; i < json.length; i++) {
        const trackItem = document.createElement("li")
        trackItem.classList.add('track-item')

        const trackNumber = document.createElement("div")
        trackNumber.classList.add('track-number')
        trackNumber.textContent = i+1
        trackItem.appendChild(trackNumber)

        const trackMain = document.createElement("div")
        trackMain.classList.add('track-main')
        trackItem.appendChild(trackMain)

            const trackImg = document.createElement("img")
            trackImg.classList.add('album-art')
            trackImg.src = json[i].track.album.images[1].url
            trackMain.appendChild(trackImg)


        const trackInfo = document.createElement("div")
        trackInfo.classList.add('track-info')
        trackMain.appendChild(trackInfo)

            const trackName = document.createElement("div")
            trackName.classList.add('track-name')
            trackName.textContent = json[i].track.name
            trackInfo.appendChild(trackName)

            const trackArtists = document.createElement("div")
            trackArtists.classList.add('track-artists')
            trackArtists.textContent = json[i].track.album.artists.map((art) => art.name)
            trackInfo.appendChild(trackArtists)

            const albumName = document.createElement("div")
            albumName.classList.add('track-album')
            albumName.textContent = json[i].track.album.name
            trackInfo.appendChild(albumName)
        

        const trackMeta = document.createElement("div")
        trackMeta.classList.add('track-meta')
        trackItem.appendChild(trackMeta)

            const duration = document.createElement("div")
            duration.classList.add('duration')

            const minutes = json[i].track.duration_ms/1000/60
            const seconds = json[i].track.duration_ms/1000%60
            
            duration.textContent = Math.floor(minutes) + ":" + Math.floor(seconds).toString().padStart(2, "0")
            trackMeta.appendChild(duration)

            const popularity = document.createElement("div")
            popularity.classList.add('popularity')
            popularity.textContent = "♪ " + json[i].track.popularity
            trackMeta.appendChild(popularity)
        
        govno +=  json[i].track.duration_ms
        
        tracksContainer.appendChild(trackItem)
    }

    const totalTracks = document.createElement("div")
    totalTracks.classList.add('total-tracks')
    totalTracks.textContent = "Треков: " + json.length
    statsContainer.appendChild(totalTracks)

    const totalDurations = document.createElement("div")
    totalDurations.classList.add('total-duration')

    const minutes = govno/1000/60%60
    const chas = govno/1000/60/60

    totalDurations.textContent = "Общая длительность: " + Math.floor(chas) + "ч " + Math.floor(minutes) + "мин"
    statsContainer.appendChild(totalDurations)

}
fetchUsers()
