function generatePassword(length,includeLowercase,includeUppercase,includeSymbol,includeNumbers){
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '1234567890';
    const symbolChars = '!@#$%^&*_()+-~₹';

    let allowedChars='';
    let password = '';

    allowedChars += includeLowercase ? lowercaseChars : '';
    allowedChars += includeUppercase ? uppercaseChars : '';
    allowedChars += includeSymbol ? symbolChars : '';
    allowedChars += includeNumbers ? numberChars : '';

    if(length < 1){
        return '( password length must be atleast 1)';
    }
    if(allowedChars.length === 0){
        return '(atleast one set of chars has to be selected)';

    }
    for(let i=0;i<length;i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }


    return password;

}

const passwordLength = 7;
const includeLowercase = true;
const includeUppercase = true;
const includeSymbol = true;
const includeNumbers = true;

const password = generatePassword(passwordLength,
                                includeLowercase,
                                includeUppercase,
                                includeSymbol,
                                includeNumbers);

console.log(`generate password : ${password}`);




