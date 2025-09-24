import cryptoJs from "crypto-js";
import leoProfanity from "leo-profanity";

const secretKey = 'mySecretKey';

const badWords = [
    "U2FsdGVkX1/MXnkBJrSCwb190LooMPXRhyXEtFD+afE=",
    "U2FsdGVkX19l6TGHxsEUOripT2/ylv4mY/HCLFwbui4=",
    "U2FsdGVkX198gWiYbl3DClgIVhshSShsCLw3zouYfrk=",
    "U2FsdGVkX1851wEf6SOhdo6GuWxJXkXmBbv5IU7wg0o=",
    "U2FsdGVkX1851wEf6SOhdo6GuWxJXkXmBbv5IU7wg0o=",
    "U2FsdGVkX1+JpcYzzY/HZxSKrbXS0QKZahJQiSF8Jqw=",
    "U2FsdGVkX18a7NHUsiZFb3rjlK2jYWORpwevfAN9KxY=",
    "U2FsdGVkX18c0mRXE23/88wACMnDrHs4V7aYWdPFsSI=",
    "U2FsdGVkX19fhmMw4eVqPSS6w4pjrMmEQHoOfbXkYt8=",
    "U2FsdGVkX1/PfeDUPTHfYXlRpqpC+hT8zninlZEGoUs=",
    "U2FsdGVkX19CXJJXM3mukvWsL+5A7MDRPL/+eBLOWuA=",
    "U2FsdGVkX1/Ks2dRRVfDOc6ScAJ6ZFwcFcrL+/l7jyw=",
    "U2FsdGVkX1+0R67ikXbuw5syJ/1pOs2ATSBHJ2Xq6n8=",
    "U2FsdGVkX1+NWqOtEcACjHwIvaDfeB01AMi7YvSAQiI=",
    "U2FsdGVkX1//ZdArawI18SokvOnv7TsRXg1KIsZDb1g=",
    "U2FsdGVkX1+xwR+mpKdJw3k4eNGn2iKYJqXwTHx2Ofk=",
    "U2FsdGVkX1/g/01qkeI+ceVnt8+jofyBAdvWMqV6xpE=",
    "U2FsdGVkX1/gXKw5AE7A26GSAr4Ourj+zGpdqMV7FNs=",
    "U2FsdGVkX18IvuN7vNIf1MS+80SO8L0nkytD8rC3wvQ=",
    "U2FsdGVkX1+HTIp1WJjKDCPe6KBSLAOroPgYW5/Rm6U=",
    "U2FsdGVkX1/e+qBISn2mLO2zH75pS1Ys7iSlvMmgxmI=",
    "U2FsdGVkX1+pxmIwU/f1oPxAv8cMGdXlXAYjg5aDHAA=",
    "U2FsdGVkX1/uLyZtURIPujqbQvkBAXKRNPwR+UCeHiQrJtDu69XQMGI9SCQNOj9A",
    "U2FsdGVkX1/FH7IzoNHSIfswAIwNRn/IPmVQfPKa6oY=",
    "U2FsdGVkX1/0es8nejnY8AF3B/9PziZOt8Iuh0YbwkI=",
    "U2FsdGVkX18+ahyjAh4QpBL0oLZvpK8lnxpCYZ2wG8o=",
    "U2FsdGVkX1/UzEm3AJLuw183xYLi0JneLsxAg8uvHZg=",
    "U2FsdGVkX18h8n6/dKCQA0FP9L79aQPcyRHJ38jnch4=",
    "U2FsdGVkX19Trn2+nttVqiK3aLQeXcYfFRGbU+y69Jk=",
    "U2FsdGVkX1/IQheeY8BbNY82pAmfkQ/NcpoTGp9ZySE=",
    "U2FsdGVkX1/o3Vq0Z/9rrRhmY3wiW/95N+i5kQ/DdHA=",
    "U2FsdGVkX1+gthIBlS5XAxKWSmQi6BGrlDDh/EL2GYU=",
    "U2FsdGVkX19eZfjQePXcos+fGY5w8TcIAphqWei8wVY=",
    "U2FsdGVkX1+Q7vrM6b2cT6AxNc0syffeKGYcV5AI/Z4=",
    "U2FsdGVkX1+TgEeLdk0v/OBkMKQpIOPWTbHJg1QT3BM=",
    "U2FsdGVkX1/u+sTHgBY9me3JZfcI10SFgOKUWB9BkGg=",
    "U2FsdGVkX1+xvJd+3pRGlcmy1vqFbJqUZlsvLCdyj2M=",
    "U2FsdGVkX18l4LzUoFuRv0suUJrxdyQHL5MQrDlPfpc=",
    "U2FsdGVkX18RE8Z+r1L6TDRKO0kXc9N8HEdfAhshKOs=",
    "U2FsdGVkX18FOhUmGGvzh8IryQkNKLHL0TyGkdTKtNg=",
    "U2FsdGVkX1/uBU4L+p5ulEpSnU7GWEMt2YOHdSQIqpQ=",
    "U2FsdGVkX18sUEq32ZfK9IL7gXJq8nMjQWNFE8D/sXY=",
    "U2FsdGVkX18F81eKKMqKEuYYJpKRxt05cpPkihxEV04=",
    "U2FsdGVkX1+MrZD+kH7vPxLAbmzeAXvoOl+wuAO9OgM=",
    "U2FsdGVkX18eeewqsmQQm3S8uV/sFvbjnVAbB523w1w=",
    "U2FsdGVkX1/fY8/ZGPvRlVxFNHkKq13cJa2uL2goiIE=",
    "U2FsdGVkX1/9IOTP+5HLIYjPoBLLAyUH9s5xa2cef+o=",
    "U2FsdGVkX1/VKleaGrsv6zX27nRD76T6+4shCokAf/w=",
    "U2FsdGVkX19u4gJkK53trqK24Ms+BLRg7VtT572lo4k=",
    "U2FsdGVkX1+dgopAUU2icRzC2mLuIofcJceeURfGpJ4grWuzxO+iJ5e9yO/rOpG8",
    "U2FsdGVkX1/frv5Qv8HJYU0jW4YAYCayzG8wgfFA+B8=",
]

// console.log(cryptoJs.AES.encrypt("", secretKey).toString())

function decryptWord(encryptedWord: string) {
    const bytes = cryptoJs.AES.decrypt(encryptedWord, secretKey);
    return bytes.toString(cryptoJs.enc.Utf8);
}

const decryptedBadWords = badWords.map(decryptWord);

leoProfanity.add(decryptedBadWords);

export function containsBadWord(text: string) {
    return leoProfanity.check(text);
}