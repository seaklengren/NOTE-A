const getGithubUser = (username) => {
    return new Promise((resolve, reject) => {
        fetch(`https://api.github.com/users/${username}`)
            .then((response) => response.json())
            .then((data) => {
                if (data.message) {
                    reject(new Error(data.message)); // e.g., "Not Found"
                } else {
                    resolve(data);
                }
            })
            .catch((error) => {
                reject(error);
            });
    });
};

// Example usage
getGithubUser("octocat")
    .then((user) => console.log(user))
    .catch((err) => console.error("Error:", err.message));