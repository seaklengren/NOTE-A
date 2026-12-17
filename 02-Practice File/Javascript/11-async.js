const getUser = async username => {
    const API_URL = `https://api.github.com/users/${username}`;
    const response = await fetch(API_URL);
    const data = response.json();
    return data;
}

getUser('Openai').then((val) => console.log(val));