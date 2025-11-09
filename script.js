    const music = document.getElementById('bgMusic')
    const btn = document.getElementById('musicBtn')
    music.volume = 0.2

    btn.addEventListener('click', () => {
      if (music.paused) {
        music.play()
        btn.textContent = '⏸ Pause Music'
      } else {
        music.pause()
        btn.textContent = '▶ Play Music'
      }
    });

    function updateClock() {
      const now = new Date()
      let h = now.getHours()
      let m = now.getMinutes()
      let s = now.getSeconds()

      h = h.toString().padStart(2, '0')
      m = m.toString().padStart(2, '0')
      s = s.toString().padStart(2, '0')

      document.getElementById("clock").innerText = `${h}:${m}:${s}`;
      document.getElementById("ampm").innerText = h >= 12 && h < 24 ? "PM" : "AM"
    }

    setInterval(updateClock, 1000)
    updateClock()