import axios from "axios";

/* -----------------------------------
   API CONFIG
----------------------------------- */
const BASE_URL = "http://192.168.1.46:5000/api/v1";

const ADMIN_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2OTU0OWViNGNiNjRmZWE5MWFhMTA3MDAiLCJlbWFpbCI6ImRhdmlkLnN0ZXBoZW4xMjNAZXhhbXBsZS5jb20iLCJyb2xlIjpbImFkbWluIl0sImlhdCI6MTc2NzE1MzM2NCwiZXhwIjoxNzY3NzU4MTY0fQ.Etp7aCn9QoFDyPp9jn8v9uQuysjcQpkzU0oWGRe35-E";

/* -----------------------------------
   Axios Instance
----------------------------------- */
export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${ADMIN_TOKEN}`,
    "Content-Type": "application/json",
  },
});

/* -----------------------------------
   GET ROLE CONFIG
----------------------------------- */
export const getRoleConfig = async (role: string) => {
  const res = await api.get(`/admin/role-configuration/${role}`);
  return res.data.data;
};

/* -----------------------------------
   UPDATE ROLE CONFIG
----------------------------------- */
export const updateRoleConfig = async (
  role: string,
  payload: {
    active: boolean;
    commission: { enabled: boolean };
    projectVisibility: any;
  }
) => {
  const res = await api.put(
    `/admin/role-configuration/${role}`,
    payload
  );
  return res.data;
};
