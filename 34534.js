let btn_like = document.getElementById("btn_like")
let like_count = document.getElementById("like_count")

if(btn_like !== null){
    let likes = 0
    if(localStorage.getItem("wx_likes") !== null){
        likes = +localStorage.getItem("wx_likes")
    }
    like_count.innerText = likes.toString()

    btn_like.addEventListener("click", ()=>{
        likes++
        like_count.innerText = likes.toString()
        localStorage.setItem("wx_likes", likes.toString())
    })
}

let player_btns = document.getElementsByClassName("btn-player")
let player_info = document.getElementById("player_info")

if(player_info !== null){
    let stats = [
        "BoarSniper — K/D: 1.38 | Головна зброя: AWP",
        "CapHryak — K/D: 1.15 | Головна зброя: AK-47",
        "RushPig — K/D: 1.27 | Головна зброя: M4A1-S",
        "ShadowW — K/D: 1.22 | Головна зброя: AK-47",
        "FlashMaster — K/D: 1.10 | Головна зброя: MP9",
        "SenseiW — Тренер | Тактики та аналіз демо"
    ]

    for(let i = 0; i < player_btns.length; i++){
        player_btns[i].addEventListener("click", ()=>{
            player_info.innerText = stats[i]
        })
    }
}

let fan_input = document.getElementById("fan_input")
let btn_send = document.getElementById("btn_send")
let btn_clear_chat = document.getElementById("btn_clear_chat")
let fan_list = document.getElementById("fan_list")

if(fan_list !== null){
    let messages = []
    if(localStorage.getItem("wx_chat") !== null){
        messages = JSON.parse(localStorage.getItem("wx_chat"))
    }

    let show_chat = ()=>{
        let text = ""
        for(let i = 0; i < messages.length; i++){
            text = text + (i + 1) + ". " + messages[i] + "\n"
        }
        fan_list.innerText = text
    }
    show_chat()

    btn_send.addEventListener("click", ()=>{
        if(fan_input.value !== ""){
            messages.push(fan_input.value)
            localStorage.setItem("wx_chat", JSON.stringify(messages))
            fan_input.value = ""
            show_chat()
        }
    })

    btn_clear_chat.addEventListener("click", ()=>{
        messages = []
        localStorage.removeItem("wx_chat")
        show_chat()
    })
}