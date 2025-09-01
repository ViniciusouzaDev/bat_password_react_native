export default function generatePass(){
    var password: string = ''
    var characters: string = 'Aa@$#1234567890abcdefghijFGHIJKLMNOP!UVxwYZyz'
    var passwordLength = 8

    for (var index = 0; index < 8; index++){
        password += characters.charAt(
            Math.floor (Math.random() * characters.length)
        )
    } 

    return password
}