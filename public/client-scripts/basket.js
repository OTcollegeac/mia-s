sessionStorage.clear()

function addToCart(productId) {

    console.log(sessionStorage.length)
    let result = sessionStorage.getItem(productId)

    if( result != null) {
        let key = productId
        let value = parseInt(result) + 1
        sessionStorage.removeItem(productId)
        sessionStorage.setItem(productId,value)
    } else {
        sessionStorage.setItem(productId,'1')
    }
    let span = document.getElementById(productId)
    validate(productId)
    span.textContent = sessionStorage.getItem(productId);

    console.log(result)

}
function removeFromCart(productId){
    console.log(sessionStorage.length)
    let result = sessionStorage.getItem(productId)

    if( result != null) {
        let key = productId
        let value = parseInt(result) - 1
        sessionStorage.removeItem(productId)
        sessionStorage.setItem(productId,value)
    } else {
        sessionStorage.setItem(productId,'0')
    }
    let span = document.getElementById(productId)
    validate(productId)
    span.textContent = sessionStorage.getItem(productId);
    console.log(result)
}

function validate(productId) {
    if (sessionStorage.getItem(productId) <= 0){
        sessionStorage.removeItem(productId)
        sessionStorage.setItem(productId,0)
    
    }
        



}