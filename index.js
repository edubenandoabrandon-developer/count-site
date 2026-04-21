const h2 = document.getElementById("h2")
        const birthday = new Date("2026-04-28T00:00:00")
        function  value(){
            const now = new Date()
            const diff = birthday - now
            if(diff<=0){
                h2.textContent = "HAPPY BIRTHDAY MAESTRO🍾🎂🍰"
                return
            }
            const days = Math.floor(diff/(1000*60*60*24))
            const hours = Math.floor((diff/(1000*60*60)%24))
            const minutes= Math.floor((diff/(1000*60)%60))
            const seconds = Math.floor((diff/1000)%60)
            h2.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`
        }
        setInterval(value,1000)
