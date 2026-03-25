const API_URL = "http://localhost:8080/students";

const handleResponse = async (response) => {
  if (!response.ok) {
    const msg = await response.text();
    throw new Error(`API error ${response.status}: ${msg}`);
  }
  return response.json();
};

export const getStudents = () =>
  fetch(API_URL, { headers: { "Content-Type": "application/json" } }).then(handleResponse);

export const addStudent = (student) =>
  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  }).then(handleResponse);

export const updateStudent = (id, student) =>
  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  }).then(handleResponse);

export const deleteStudent = (id) =>
  fetch(`${API_URL}/${id}`, { method: "DELETE" }).then((response) => {
    if (!response.ok) {
      throw new Error(`API error ${response.status}`);
    }
    return null;
  });