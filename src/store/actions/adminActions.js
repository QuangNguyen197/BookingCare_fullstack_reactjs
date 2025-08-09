import actionTypes from "./actionTypes";
import {
  getAllCodeFromService,
  createNewUserService,
  getAllUsers,
  deleteUserService,
  editUserFromService,
  getTopDoctorHomeService,
  getAllDoctors,
  saveInforDoctorFromService,
} from "../../services/userService";
import { toast } from "react-toastify";
import { dispatch } from "../../redux";
import { act } from "react";

export const fetchGenderStart = () => {
  return async (dispatch, getState) => {
    dispatch({
      type: actionTypes.FETCH_GENDER_START,
    });
    try {
      let res = await getAllCodeFromService("Gender");
      if (res && res.errCode === 0) {
        dispatch(fetchGenderSuccess(res.data));
      } else {
        dispatch(fetchGenderFailed());
      }
    } catch (e) {
      dispatch(fetchGenderFailed());
      console.log("fetchGenderStart failed", e);
    }
  };
};

export const fetchGenderFailed = () => ({
  type: actionTypes.FETCH_GENDER_FAILED,
});

export const fetchGenderSuccess = (genderData) => ({
  type: actionTypes.FETCH_GENDER_SUCCESS,
  data: genderData,
});

export const fetchPositionStart = () => {
  return async (dispatch, getState) => {
    try {
      let res = await getAllCodeFromService("Position");
      if (res && res.errCode === 0) {
        dispatch(fetchPositionSuccess(res.data));
      } else {
        dispatch(fetchPositionFailed());
      }
    } catch (e) {
      dispatch(fetchPositionFailed());
      console.log("fetchPositionStart failed", e);
    }
  };
};

export const fetchPositionFailed = () => ({
  type: actionTypes.FETCH_POSITION_FAILED,
});

export const fetchPositionSuccess = (positionData) => ({
  type: actionTypes.FETCH_POSITION_SUCCESS,
  data: positionData,
});

export const fetchRoleStart = () => {
  return async (dispatch, getState) => {
    try {
      let res = await getAllCodeFromService("Role");
      if (res && res.errCode === 0) {
        dispatch(fetchRoleSuccess(res.data));
      } else {
        dispatch(fetchRoleFailed());
      }
    } catch (e) {
      dispatch(fetchRoleFailed());
      console.log("fetchRoleStart failed", e);
    }
  };
};

export const fetchRoleFailed = () => ({
  type: actionTypes.FETCH_ROLE_FAILED,
});

export const fetchRoleSuccess = (roleData) => ({
  type: actionTypes.FETCH_ROLE_SUCCESS,
  data: roleData,
});

export const createUser = (data) => {
  return async (dispatch, getState) => {
    try {
      let res = await createNewUserService(data);
      if (res && res.errCode === 0) {
        toast.success("Successfully created new user!");
        dispatch(createUserSuccess());
        dispatch(fetchAllUsers());
      } else {
        toast.error("OOPS! Can not create a user");
        dispatch(createUserFailed());
      }
    } catch (e) {
      toast.error("OOPS! Can not create a user");
      dispatch(createUserFailed());
      console.log("createUser failed", e);
    }
  };
};

export const createUserSuccess = () => ({
  type: actionTypes.CREATE_USER_SUCCESS,
});

export const createUserFailed = () => ({
  type: actionTypes.CREATE_USER_FAILED,
});

export const fetchAllUsers = () => {
  return async (dispatch, getState) => {
    try {
      let res = await getAllUsers("ALL");
      if (res && res.errCode === 0) {
        dispatch(fetchAllUsersSuccess(res.users.reverse()));
      } else {
        toast.error("Fetch all users error!");
        dispatch(fetchAllUsersFailed());
      }
    } catch (e) {
      toast.error("Fetch all users error!");
      dispatch(fetchAllUsersFailed());
      console.log("fetchAllUsers failed", e);
    }
  };
};

export const fetchAllUsersFailed = () => ({
  type: actionTypes.FETCH_ALL_USERS_FAILED,
});

export const fetchAllUsersSuccess = (data) => ({
  type: actionTypes.FETCH_ALL_USERS_SUCCESS,
  users: data,
});

export const deleteUser = (userId) => {
  return async (dispatch, getState) => {
    try {
      let res = await deleteUserService(userId);
      if (res && res.errCode === 0) {
        toast.success("Delete user success!");
        dispatch(deleteUserSuccess());
        dispatch(fetchAllUsers());
      } else {
        toast.error("Can not delete a user!");
        dispatch(deleteUserFailed());
      }
    } catch (e) {
      toast.error("Can not delete a user!");
      dispatch(deleteUserFailed());
      console.log("deleteUser failed", e);
    }
  };
};

export const deleteUserFailed = () => ({
  type: actionTypes.DELETE_USER_FAILED,
});

export const deleteUserSuccess = () => ({
  type: actionTypes.DELETE_USER_SUCCESS,
});

export const editUser = (data) => {
  return async (dispatch, getState) => {
    try {
      let res = await editUserFromService(data);
      if (res && res.errCode === 0) {
        toast.success("Edit user success!");
        dispatch(editUserSuccess());
        dispatch(fetchAllUsers());
      } else {
        toast.error("Can not edit a user!");
        dispatch(editUserFailed());
      }
    } catch (e) {
      toast.error("Can not edit a user!");
      dispatch(editUserFailed());
      console.log("editUser failed", e);
    }
  };
};

export const editUserFailed = () => ({
  type: actionTypes.EDIT_USER_FAILED,
});

export const editUserSuccess = () => ({
  type: actionTypes.EDIT_USER_SUCCESS,
});

export const fetchTopDoctors = () => {
  return async (dispatch, getState) => {
    try {
      let res = await getTopDoctorHomeService(10);
      if (res && res.errCode === 0) {
        toast.success("Successfully fetch top doctors!");
        dispatch({
          type: actionTypes.FETCH_TOP_DOCTORS_SUCCESS,
          data: res.data,
        });
      } else {
        toast.error("Unable to fetch top doctors");
        dispatch({
          type: actionTypes.FETCH_TOP_DOCTORS_FAILED,
        });
      }
    } catch (e) {
      toast.error("Unable to fetch top doctors");
      dispatch({
        type: actionTypes.FETCH_TOP_DOCTORS_FAILED,
      });
      console.log("fetchTopDoctors failed", e);
    }
  };
};

export const fetchAllDoctors = () => {
  return async (dispatch, getState) => {
    try {
      let res = await getAllDoctors();
      if (res && res.errCode === 0) {
        toast.success("Successfully fetch all doctors!");
        dispatch({
          type: actionTypes.FETCH_ALL_DOCTORS_SUCCESS,
          data: res.data,
        });
      } else {
        toast.error("Unable to fetch all doctors");
        dispatch({
          type: actionTypes.FETCH_ALL_DOCTORS_FAILED,
        });
      }
    } catch (e) {
      toast.error("Unable to fetch all doctors");
      dispatch({
        type: actionTypes.FETCH_ALL_DOCTORS_FAILED,
      });
      console.log("fetchAllDoctors failed", e);
    }
  };
};

export const saveDoctorInfor = (data) => {
  return async (dispatch, getState) => {
    try {
      let res = await saveInforDoctorFromService(data);
      if (res && res.errCode === 0) {
        toast.success("Successfully save doctor information!");
        dispatch({
          type: actionTypes.SAVE_INFOR_DOCTOR_SUCCESS,
        });
      } else {
        console.log("check error from else", res);
        toast.error("Unable to save doctor information!");
        dispatch({
          type: actionTypes.SAVE_INFOR_DOCTOR_FAILED,
        });
      }
    } catch (e) {
      toast.error("Unable to save doctor information!");
      dispatch({
        type: actionTypes.SAVE_INFOR_DOCTOR_FAILED,
      });
      console.log("saveDoctorInfor failed", e);
    }
  };
};

export const fetchAllScheduleTime = () => {
  return async (dispatch, getState) => {
    try {
      let res = await getAllCodeFromService("TIME");
      if (res && res.errCode === 0) {
        toast.success("Successfully get all schedule times!");
        dispatch({
          type: actionTypes.FETCH_ALLCODE_SCHEDULE_TIME_SUCCESS,
          dataTime: res.data,
        });
      } else {
        toast.error("Unable to get all schedule times!");
        dispatch({
          type: actionTypes.FETCH_ALLCODE_SCHEDULE_TIME_FAILED,
        });
      }
    } catch (e) {
      toast.error("Unable to get all schedule times!");
      dispatch({
        type: actionTypes.FETCH_ALLCODE_SCHEDULE_TIME_FAILED,
      });
      console.log("fetchAllScheduleTime failed", e);
    }
  };
};
