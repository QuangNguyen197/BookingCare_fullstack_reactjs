import axios from "../axios";

const handleLoginApi = (email, password) => {
  try {
    return axios.post(
      "/api/login",
      { email: email, password: password },
      { withCredentials: true } // cross-origin access
    );
  } catch (e) {
    // Handle or throw error as needed
    throw e;
  }
};

const getAllUsers = (userId) => {
  // template string
  return axios.get(`/api/get-all-users?id=${userId}`);
};

const createNewUserService = (data) => {
  return axios.post("/api/create-new-user", data);
};

const deleteUserService = (userId) => {
  return axios.delete("/api/delete-user", {
    data: { id: userId },
  });
};

const editUserFromService = (inputData) => {
  return axios.put("/api/edit-user", inputData);
};

const getAllCodeFromService = (inputType) => {
  return axios.get(`/api/allcodes?type=${inputType}`);
};

const getTopDoctorHomeService = (limit) => {
  return axios.get(`/api/top-doctor-home?limit=${limit}`);
};

const getAllDoctors = () => {
  return axios.get(`/api/get-all-doctors`);
};

const saveInforDoctorFromService = (data) => {
  return axios.post(`/api/save-infor-doctor`, data);
};

const getDetailInforDoctor = (id) => {
  return axios.get(`/api/get-details-doctor-by-id?id=${id}`);
};
export {
  handleLoginApi,
  getAllUsers,
  createNewUserService,
  deleteUserService,
  editUserFromService,
  getAllCodeFromService,
  getTopDoctorHomeService,
  getAllDoctors,
  saveInforDoctorFromService,
  getDetailInforDoctor,
};
