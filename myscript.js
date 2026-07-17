const usersTable = document.getElementById('usersTable')
const inputField = document.getElementById('inputField')
const search = document.getElementById('submitBtn')
let allUsers = []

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




//EVENT LISTENER
search.addEventListener('click', (e)=>{
    e.preventDefault()

    const searchValue = inputField.value.toLowerCase().trim()
    console.log(searchValue)

    const filteredUsers = allUsers.filter((user)=>{
        return (user.name).toLowerCase().includes(searchValue)
    })
    displayUsers(filteredUsers)
})