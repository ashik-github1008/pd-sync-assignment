import axios from "axios";
import { PipedrivePerson } from "../types";

const API_KEY = process.env.PIPEDRIVE_API_KEY!;
const COMPANY_DOMAIN = process.env.PIPEDRIVE_COMPANY_DOMAIN!;
const BASE_URL = `https://${COMPANY_DOMAIN}.pipedrive.com/api/v1`;

export async function searchPersonByName(name: string): Promise<any | null> {
  const res = await axios.get(`${BASE_URL}/persons/search`, {
    params: { term: name, api_token: API_KEY },
  });
  return res.data.data?.items?.[0]?.item || null;
}

export async function createPerson(
  payload: PipedrivePerson
): Promise<PipedrivePerson> {
  const res = await axios.post(`${BASE_URL}/persons`, payload, {
    params: { api_token: API_KEY },
  });
  return res.data.data;
}

export async function updatePerson(
  id: number,
  payload: PipedrivePerson
): Promise<PipedrivePerson> {
  const res = await axios.put(`${BASE_URL}/persons/${id}`, payload, {
    params: { api_token: API_KEY },
  });
  return res.data.data;
}
