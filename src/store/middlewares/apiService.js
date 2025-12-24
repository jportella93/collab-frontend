export const API = Symbol('API'); //ask what this

export default baseURL => store => next => action => {
  let token = store.getState().jwt;
  if (action[API] ){
    if (!baseURL) {
      const newAction = {
        ...action,
        type: action.type + '_FAILURE',
        error: {
          message: 'Backend not configured. Set REACT_APP_API_BASE_URL for API calls.',
          url: null
        }
      };
      delete newAction[API];
      store.dispatch(newAction);
      next(action);
      return;
    }

    const path = action[API].path || '';
    const method = (action[API].method || 'GET').toUpperCase();

    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...(action[API].headers || {})
    };

    const options = {
      method,
      headers
    };

    if (action[API].body !== undefined && method !== 'GET' && method !== 'HEAD') {
      options.body = JSON.stringify(action[API].body);
    }

    const url = `${baseURL || ''}${path}`;

    fetch(url, options)
      .then(async (res) => {
        const contentType = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
        const isJson = contentType.includes('application/json');
        const data = isJson ? await res.json().catch(() => null) : await res.text().catch(() => '');

        if (!res.ok) {
          const err = new Error(`Request failed: ${res.status} ${res.statusText}`);
          err.status = res.status;
          err.data = data;
          throw err;
        }

        // Grab the token from the body and store it in the store
        if (data && typeof data === 'object' && data.jwt) {
          token = data.jwt;
          store.dispatch({ type: 'SET_TOKEN', data: token });
          delete data.jwt;
        }

        return data;
      })
      .then((data) => {
        const newAction = {
          ...action,
          type: action.type + '_SUCCESS',
          data
        };
        delete newAction[API];
        store.dispatch(newAction);
      })
      .catch((error) => {
        const newAction = {
          ...action,
          type: action.type + '_FAILURE',
          error: {
            message: error && error.message ? error.message : 'Request failed',
            status: error && error.status ? error.status : undefined,
            data: error && Object.prototype.hasOwnProperty.call(error, 'data') ? error.data : undefined,
            url
          }
        };
        delete newAction[API];
        store.dispatch(newAction);
      });
  }
  next(action);
};
