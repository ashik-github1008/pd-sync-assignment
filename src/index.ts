import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { mapInputToPipedrive } from "./utils/mapper";
import {
  searchPersonByName,
  createPerson,
  updatePerson,
} from "./services/pipedrive";
import { InputData, Mapping, PipedrivePerson } from "./types";

dotenv.config();

console.log(
  "🔑 API_KEY:",
  process.env.PIPEDRIVE_API_KEY ? "Loaded" : "Missing"
);
console.log("🏢 DOMAIN:", process.env.PIPEDRIVE_COMPANY_DOMAIN);

export async function syncPdPerson(): Promise<PipedrivePerson | null> {
  try {
    // Load input and mapping JSON
    const inputData: InputData = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../mappings/inputData.json"),
        "utf-8"
      )
    );
    const mappings: Mapping[] = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../mappings/mappings.json"),
        "utf-8"
      )
    );

    // Build person payload
    const personPayload = mapInputToPipedrive(inputData, mappings);

    if (!personPayload.name) {
      throw new Error("Missing required 'name' field in mapped payload");
    }

    // Check if person exists
    const existing = await searchPersonByName(personPayload.name);

    let result: PipedrivePerson;
    if (existing) {
      result = await updatePerson(existing.id, personPayload);
      console.log(`Updated existing person: ${existing.name}`);
    } else {
      result = await createPerson(personPayload);
      console.log(`Created new person: ${result.name}`);
    }

    return result;
  } catch (err: any) {
    console.error("Error in syncPdPerson:", err.message);
    return null;
  }
}

// Run directly if called
if (require.main === module) {
  syncPdPerson();
}
