import { apiRequest } from "@/utils/apiHelper";

export const getPatients = (page = 1, search = "", status = "") => {

  const params = new URLSearchParams();

  params.append("page", page);

  if (search) {
    params.append("search", search);
  }

  if (status) {
    params.append("status", status);
  }

  return apiRequest(`/patients?${params.toString()}`);
};

export const updatePatientStatus = async (id, status) => {
  return apiRequest(`/patients/${id}`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
};

export const deletePatient = (id) => {
  return apiRequest(`/patients/${id}`, {
    method: "DELETE",
  });
};