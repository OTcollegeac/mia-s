
 async function submitForm () {
  event.preventDefault()
  let form = document.getElementById('managementForm')
  let formData = {}
  for (let i = 0; i < form.elements.length; i++) {
    let element = form.elements[i];
    if (element.type !== "submit") {
      formData[element.name] = element.value;
      }
    }
    let jsonData = JSON.stringify(formData);
    await fetch("http://127.0.0.1:8080/management", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: jsonData
    })
}

const subform = document.getElementById('managementForm')

subform.addEventListener("submit", submitForm)