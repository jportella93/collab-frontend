const URL = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/$/, '');

let token = localStorage.getItem('token');

const apiFetch = (path, originalOptions = {}, ...rest) => {
  const url = `${URL}${path}`;
  const options = {
    ...originalOptions,
    headers:{
      Authorization: token && `Bearer ${token}`,
      ...originalOptions.headers
    }
  };
  return fetch(url, options, ...rest)
    .then(async (res) => {
      const nextToken = res.headers && res.headers.get && res.headers.get('x-token');
      if (nextToken) {
        token = nextToken;
        localStorage.setItem('token', token);
      }

      const contentType = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
      const isJson = contentType.includes('application/json');
      const data = isJson ? await res.json().catch(() => null) : await res.text().catch(() => '');
      if (!res.ok) {
        const err = new Error(`Request failed: ${res.status} ${res.statusText}`);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      return data;
    });
};

const createUser = (data) => {
  return apiFetch('/register/', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
};

const getUnvotedOperations = () => {
  return apiFetch('/vote/');
};

const getOperation = (operation) => {
  return apiFetch('/operations/' + operation);
};

const voteOperation = (data) => {
  return apiFetch('/vote/', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
};




export default {
  createUser,
  getUnvotedOperations,
  voteOperation,
  getOperation,
};
