const usersTable = document.getElementById('usersTable')
const inputField = document.getElementById('inputField')
const searchBtn = document.getElementById('submitBtn')
const searchList = document.getElementById('searchList')

const name = document.getElementById('nameField')
const username = document.getElementById('usernameField')
const email = document.getElementById('emailField')
const city = document.getElementById('cityField')

let allUsers = []
let searchSelector = name //SELEZIONE DI DEFAULT


//ASCOLTO QUALE SELEZIONE VIENE FATTA
name.addEventListener('click',(e)=>{
    e.preventDefault()
    searchSelector="name"
})
username.addEventListener('click', (e)=>{
    e.preventDefault()
    searchSelector = "username"
})
email.addEventListener('click', (e)=>{
    e.preventDefault()
    searchSelector = "email"
})


//FETCH PER CARICARE DB UTENTI
const getUsers = async () => {
    try {
        const result = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await result.json()
        console.log(data)
        displayUsers(data)
        allUsers = data
    }
    catch (err) {
        console.error(err)
    }
}
getUsers()


//CREO LA TABELLA
const createUserRow = ({ name, username, email, address, phone }) => {
    const tr = document.createElement('tr')

    const tdName = document.createElement('td')
    tdName.innerText = name
    tr.appendChild(tdName)

    const tdUsername = document.createElement('td')
    tdUsername.innerText = username
    tr.appendChild(tdUsername)

    const tdEmail = document.createElement('td')
    tdEmail.innerText = email
    tr.appendChild(tdEmail)

    const tdPhone = document.createElement('td')
    tdPhone.innerText = phone
    tr.appendChild(tdPhone)

    const tdAddress = document.createElement('td')
    tdAddress.innerText = `${address.street},${address.city}, ${address.suite}`
    tr.appendChild(tdAddress)

    return tr
}


//CICLO UTENTI DA INSERIRE IN TABELLA
const displayUsers = (users) => {
    usersTable.innerHTML = ''//svuota il contenuto per nuove ricerche
    const usersData = users.map(user => createUserRow(user))
    usersTable.append(...usersData)
}


//EVENT LISTENER SUL BOTTONE DI RICERCA
searchBtn.addEventListener('click', (e) => {
    e.preventDefault()

    const searchValue = inputField.value.toLowerCase().trim()
    console.log(searchValue)

    saveSearch(searchValue)
    displaySearchHistory() //per mostrare i termini cercati

    const filteredUsers = allUsers.filter((user) => {
        return (user.name).toLowerCase().includes(searchValue)
    })
    displayUsers(filteredUsers)
})



//PRELEVO L'ARRAY DAL LOCAL STORAGE e lo converto in un formato leggibile
const getSearchHistory = () => {
    const savedData = sessionStorage.getItem('searchHistory')
    if (savedData !== null) {
        return JSON.parse(savedData)
    }
    else {
        return []
    }
}

//PER SALVARE LE NUOVE KEYWORD NEL LOCAL STORAGE E CONVERTIRE IN JSON
const saveSearch = (keyword) => {
    let historyList = getSearchHistory()
    historyList.push(keyword)
    sessionStorage.setItem('searchHistory', JSON.stringify(historyList))
}

//CREO IL DOM PER VISUALIZZARE I RISULTATI
const createSearchRow = (keyword) => {
    const searchedWord = document.createElement('li')
    searchedWord.innerText = keyword
    return searchedWord
}

//MOSTRO I RISULTATI
const displaySearchHistory = () => {
    let historyList = getSearchHistory()
    searchList.innerHTML = ''
    const newWordsSearched = historyList.map(keyword => createSearchRow(keyword))
    searchList.append(...newWordsSearched)
}
displaySearchHistory()