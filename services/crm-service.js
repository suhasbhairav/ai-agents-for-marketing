import { companies, contacts, deals } from "@/lib/demo-data";

export async function listContacts() {
  return contacts;
}

export async function listCompanies() {
  return companies;
}

export async function listDeals() {
  return deals;
}
