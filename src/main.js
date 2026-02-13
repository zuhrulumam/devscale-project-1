
const API_URL="https://v1.appbackend.io/v1/rows/Uk1RBOawuWpg"

async function getData(URL) {
    const response = await fetch(URL)
    const data = await response.json()
    return data
}

async function main(){
  const todos = await getData(API_URL)

  if (todos.data.length == 0){
    const info = document.createElement("h1")
    info.textContent = "Aman, tidak ada yang perlu dilakuin"
    document.body.append(info)
    return
  }

  todos.data.forEach(element => {
      const todoContainer = document.createElement("div")
      const titleContainer = document.createElement("h3")
      const descContainer = document.createElement("p")
console.log(element)
      titleContainer.textContent = element.task_name
      descContainer.textContent = element.description
      todoContainer.append(titleContainer, descContainer)

      document.body.append(todoContainer)
  });
}

main()

const taskEl = document.getElementById("task")
const descEl = document.getElementById("description")
const submitEl = document.getElementById("submit")

submitEl.addEventListener("click", async ()=> {
  const taskVal = taskEl.value
  const descVal = descEl.value

  await fetch(API_URL, {
    method: "POST",
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify([{"task_name": taskVal, "description": descVal}])
  })

  window.location.reload()
})


