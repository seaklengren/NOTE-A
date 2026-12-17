const getUser = username => {
    const API_URL = `https://api.github.com/users/${username}`;
    return fetch(API_URL).then ((value) => value.json());
}

getUser('openai').then((val) => console.log(val));