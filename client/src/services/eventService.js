const BASE_URL = '/api/events';

/**
 * Generic helper that fetches a URL and parses JSON.
 * Throws an Error with the server message if the response is not ok.
 */
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data.data;
}

/**
 * Retrieve all events sorted by date ascending.
 * @returns {Promise<Array>}
 */
export const getAllEvents = () => request(BASE_URL);

/**
 * Retrieve a single event by its MongoDB ObjectId.
 * @param {string} id
 * @returns {Promise<Object>}
 */
export const getEventById = (id) => request(`${BASE_URL}/${id}`);

/**
 * Create a new event.
 * @param {Object} data — event payload
 * @returns {Promise<Object>}
 */
export const createEvent = (data) =>
  request(BASE_URL, { method: 'POST', body: JSON.stringify(data) });

/**
 * Update an existing event by ID.
 * @param {string} id
 * @param {Object} data — updated fields
 * @returns {Promise<Object>}
 */
export const updateEvent = (id, data) =>
  request(`${BASE_URL}/${id}`, { method: 'PUT', body: JSON.stringify(data) });

/**
 * Delete an event by ID.
 * @param {string} id
 * @returns {Promise<Object>}
 */
export const deleteEvent = (id) =>
  request(`${BASE_URL}/${id}`, { method: 'DELETE' });
