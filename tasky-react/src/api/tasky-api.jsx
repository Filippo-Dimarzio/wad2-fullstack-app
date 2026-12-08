export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const getPlaces = async () => {
    const response = await fetch(
        `http://localhost:8080/api/places`, {
        headers: {
            'Authorization': window.localStorage.getItem('token')
        }
    }
    )
    return response.json();
};

export const getPlace = async (id) => {
    const response = await fetch(
        `http://localhost:8080/api/places/${id}`, {
        headers: {
            'Authorization': window.localStorage.getItem('token')
        }
    }
    )
    return response.json();
};

export const addPlace = async(data) => {
    const res = await fetch(
        `http://localhost:8080/api/places`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const deletePlace = async (id) => {
    const res = fetch(
        `http://localhost:8080/api/places/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const updatePlace = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/places/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};
