console.log("Javascript is working")
async function main() {
    let a = await fetch("http://127.0.0.1:5500/songs/")
    let response = await a.text()
    console.log(respomse)
}

main()